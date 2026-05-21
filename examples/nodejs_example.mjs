/**
 * BlueEagle AI Gateway - Node.js Example
 * 蓝鹰AI网关 - Node.js调用示例
 *
 * Requirements:
 *   npm install openai
 *   Node.js 18+
 */

import OpenAI from 'openai';

// ============================================
// 配置 - Configuration
// ============================================
const API_KEY = 'your-blueeagle-api-key';  // 替换为您的蓝鹰API Key
const BASE_URL = 'https://ahg.codes/v1';   // 蓝鹰网关地址

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ------------------------------------------
// 1. Basic Chat Completion / 基础对话
// ------------------------------------------
async function chatCompletionExample() {
  console.log('='.repeat(50));
  console.log('Chat Completion Example / 对话补全示例');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'What is BlueEagle AI Gateway?' },
    ],
    max_tokens: 1024,
    temperature: 0.7,
  });

  console.log(`Model: ${response.model}`);
  console.log(`Usage: ${JSON.stringify(response.usage)}`);
  console.log(`Response: ${response.choices[0].message.content}`);
  console.log();
}

// ------------------------------------------
// 2. Streaming Chat / 流式输出
// ------------------------------------------
async function streamingExample() {
  console.log('='.repeat(50));
  console.log('Streaming Example / 流式输出示例');
  console.log('='.repeat(50));

  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Explain quantum computing in simple terms.' },
    ],
    stream: true,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    process.stdout.write(content);
  }
  console.log('\n');
}

// ------------------------------------------
// 3. Claude Model / Claude模型
// ------------------------------------------
async function claudeExample() {
  console.log('='.repeat(50));
  console.log('Claude Example / Claude模型示例');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20241022',
    messages: [
      { role: 'user', content: 'Write a haiku about AI.' },
    ],
    max_tokens: 256,
  });

  console.log(`Model: ${response.model}`);
  console.log(`Response: ${response.choices[0].message.content}`);
  console.log();
}

// ------------------------------------------
// 4. Gemini Model / Gemini模型
// ------------------------------------------
async function geminiExample() {
  console.log('='.repeat(50));
  console.log('Gemini Example / Gemini模型示例');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'What are the latest advances in AI?' },
    ],
    max_tokens: 1024,
  });

  console.log(`Model: ${response.model}`);
  console.log(`Response: ${response.choices[0].message.content}`);
  console.log();
}

// ------------------------------------------
// 5. Multi-turn Conversation / 多轮对话
// ------------------------------------------
async function multiTurnExample() {
  console.log('='.repeat(50));
  console.log('Multi-turn Example / 多轮对话示例');
  console.log('='.repeat(50));

  const messages = [
    { role: 'system', content: 'You are a coding assistant.' },
    { role: 'user', content: 'What is Python?' },
    { role: 'assistant', content: 'Python is a high-level programming language known for its simplicity and readability.' },
    { role: 'user', content: 'Can you show me a hello world example?' },
  ];

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
    max_tokens: 512,
  });

  console.log(`Response: ${response.choices[0].message.content}`);
  console.log();
}

// ============================================
// Main / 主函数
// ============================================
async function main() {
  console.log('🦅 BlueEagle AI Gateway - Node.js Examples');
  console.log('🌐 Official Site: https://ahg.codes');
  console.log('💡 Replace "your-blueeagle-api-key" with your actual API key');
  console.log();

  // Uncomment to run examples / 取消注释以运行示例
  // await chatCompletionExample();
  // await streamingExample();
  // await claudeExample();
  // await geminiExample();
  // await multiTurnExample();
}

main().catch(console.error);
