const express = require('express');
const router = express.Router();
const College = require('../models/College');

// Get Filters (Districts, Branches, Categories)
router.get('/filters', async (req, res) => {
    try {
        const districts = await College.distinct('district');
        const branches = await College.distinct('branch');
        const categories = await College.distinct('category');

        // Sort them
        districts.sort();
        branches.sort();
        categories.sort();

        res.json({ districts, branches, categories });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get Colleges (General Search/Explore)
router.get('/colleges', async (req, res) => {
    try {
        const { district, tier, limit } = req.query;
        const query = {};

        if (district) query.district = district;
        if (tier) query.tier = tier;

        const colleges = await College.find(query)
            .sort({ tier: 1, cutoff: -1 }) // Best Tiers first, then high cutoffs
            .limit(parseInt(limit) || 12);

        res.json(colleges);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get Single College by Code
router.get('/colleges/:code', async (req, res) => {
    try {
        const college = await College.findOne({ code: req.params.code });
        if (!college) return res.status(404).json({ msg: 'College not found' });
        res.json(college);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Predict Colleges
router.post('/predict', async (req, res) => {
    const { cutoff, category, preferredBranch, preferredDistrict, preferredTier, preferredCode } = req.body;

    if (!cutoff || !category) {
        return res.status(400).json({ msg: 'Cutoff and Category are required' });
    }

    try {
        const query = {
            category: category,
            cutoff: { $lte: cutoff } // Colleges with cutoff <= user's marks
        };

        if (preferredBranch && preferredBranch.length > 0) {
            query.branch = { $in: preferredBranch };
        }

        if (preferredDistrict && preferredDistrict.length > 0) {
            query.district = { $in: preferredDistrict };
        }

        if (preferredCode) {
            query.code = preferredCode;
        }

        // Tier filtering logic could be added here if frontend sends it

        // Fetch colleges
        // Limit to 100 for performance
        let colleges = await College.find(query)
            .sort({ cutoff: -1 }) // Best colleges first (closest to user cutoff)
            .limit(200)
            .lean();

        // specific sorting if Tier is important
        // Custom sort: Tier 1 A > Tier 1 B ...
        // Map tiers to weight
        const tierWeight = {
            '1': 100,
            '2': 50,
            '3': 0
        };
        const subTierWeight = {
            'A': 4, 'B': 3, 'C': 2, 'D': 1
        };

        const getScore = (c) => {
            let score = (tierWeight[c.tier] || 0) + (subTierWeight[c.subTier] || 0);
            return score;
        };

        // Post-process to add "Chance" and sort by Tier then Cutoff
        const results = colleges.map(c => {
            const diff = cutoff - c.cutoff;
            let chance = 'Low';
            if (diff >= 5) chance = 'High';
            else if (diff >= 2) chance = 'Medium';
            else chance = 'Low';
            // Adjust chance logic: if diff is huge (e.g. user 190, college 120), chance is Very High.
            // But maybe user wants "Best Reach".

            return { ...c, diff, chance };
        });

        // Sort: 
        // Primary: Tier Score (Desc)
        // Secondary: Cutoff (Desc)
        results.sort((a, b) => {
            const scoreA = getScore(a);
            const scoreB = getScore(b);
            if (scoreA !== scoreB) return scoreB - scoreA;
            return b.cutoff - a.cutoff;
        });

        res.json(results);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Prediction Error' });
    }
});

// Get Top Colleges
router.get('/top-colleges', async (req, res) => {
    try {
        // Fetch OC records to standardize ranking
        // If a college is top tier, it will have OC seats.
        const colleges = await College.find({ category: 'OC' })
            .select('name code district cutoff nirfRank branch tier')
            .sort({ cutoff: -1 })
            .lean();

        // Deduplicate by Code (Keep highest cutoff branch for that college)
        const seenCodes = new Set();
        const uniqueColleges = [];

        for (const col of colleges) {
            if (!seenCodes.has(col.code)) {
                // Add High Demand Badge logic
                col.isHighDemand = col.cutoff >= 190;

                // Add default random image or placeholder if needed, 
                // but for now relying on frontend to handle UI.

                uniqueColleges.push(col);
                seenCodes.add(col.code);
            }
            if (uniqueColleges.length >= 20) break;
        }

        res.json(uniqueColleges);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
