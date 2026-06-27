const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const { runShopAgent } = require('../services/agentService');
const authenticate = require('../middleware/authenticate');
const authorizeRoles = require('../middleware/authorization');

// POST /api/ai/agent
// New agent route. Accepts a plain message and returns the agent's answer.
// The agent decides which tools to call -- checkOrderStatus, searchProducts,
// or getRefundPolicy -- based on what the message asks.

router.post('/agent', authenticate, authorizeRoles('admin', 'user'),
    async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ error: 'message is required' });
            
        }
        const answer = await runShopAgent(message);
        res.json({ answer });
    } catch (error) {
        console.error('Error in /agent:', error);
        res.status(500).json({ error: 'Failed to run agent' });
    }
});

module.exports = router;