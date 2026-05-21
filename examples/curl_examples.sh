#!/bin/bash
# ============================================
# BlueEagle AI Gateway - cURL Examples
# 蓝鹰AI网关 - cURL调用示例
# ============================================

API_KEY="your-blueeagle-api-key"  # 替换为您的蓝鹰API Key
BASE_URL="https://ahg.codes/v1"

echo "🦅 BlueEagle AI Gateway - cURL Examples"
echo "🌐 Official Site: https://ahg.codes"
echo ""

# ------------------------------------------
# 1. Basic Chat Completion / 基础对话
# ------------------------------------------
echo "=== 1. Basic Chat Completion (GPT-4o) ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello from BlueEagle!"}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "Install python3 for formatted output"
echo -e "\n"

# ------------------------------------------
# 2. Streaming Chat / 流式对话
# ------------------------------------------
echo "=== 2. Streaming Chat Completion ==="
curl -N "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Count from 1 to 5"}
    ],
    "stream": true
  }'
echo -e "\n"

# ------------------------------------------
# 3. Claude Model / Claude模型
# ------------------------------------------
echo "=== 3. Claude 3.5 Sonnet ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [
      {"role": "user", "content": "Write a haiku about AI."}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "Install python3 for formatted output"
echo -e "\n"

# ------------------------------------------
# 4. Gemini Model / Gemini模型
# ------------------------------------------
echo "=== 4. Gemini 2.5 Pro ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "What is quantum computing?"}
    ],
    "max_tokens": 512
  }' | python3 -m json.tool 2>/dev/null || echo "Install python3 for formatted output"
echo -e "\n"

# ------------------------------------------
# 5. List Models / 查看可用模型
# ------------------------------------------
echo "=== 5. List Available Models ==="
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null || echo "Install python3 for formatted output"
echo -e "\n"

echo "✅ All examples completed!"
echo "💡 Replace 'your-blueeagle-api-key' with your actual API key from https://ahg.codes"
