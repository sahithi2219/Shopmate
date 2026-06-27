 const { createAgent } = require('langchain');
const { checkOrderStatusTool } = require('../tools/shopTools');

const agent = createAgent({
    model: 'google-genai:gemini-2.5-flash',
    tools: [checkOrderStatusTool],
    systemPrompt:
        'You are a helpful customer support assistant for ShopMATE. ' +
        'ShopMATE is an online store.' +
        'Use the available tools to answer questions about orders. ' +
        'Always be polite and concise. ' +
        'If you cannot find the information, say so clearly.',
});
// runShopAgent sends one user message to the agent and returns
// the final text answer. The agent may call one or more tools
// internally before producing that answer.
async function runShopAgent(userMessage) {
    const result = await agent.invoke({
        messages: [{ role: 'user', content: userMessage }],
    });

    return String(result.messages.at(-1).content);
}

module.exports = { runShopAgent };