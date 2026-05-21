"""
BlueEagle AI Gateway - Python Example
蓝鹰AI网关 - Python调用示例

Requirements: pip install openai
"""

from openai import OpenAI

# ============================================
# 配置 - Configuration
# ============================================
API_KEY = "your-blueeagle-api-key"  # 替换为您的蓝鹰API Key
BASE_URL = "https://ahg.codes/v1"   # 蓝鹰网关地址

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)


def chat_completion_example():
    """基础对话补全示例 / Basic Chat Completion Example"""
    print("=" * 50)
    print("Chat Completion Example / 对话补全示例")
    print("=" * 50)

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "What is BlueEagle AI Gateway?"}
        ],
        max_tokens=1024,
        temperature=0.7
    )

    print(f"Model: {response.model}")
    print(f"Usage: {response.usage}")
    print(f"Response: {response.choices[0].message.content}")
    print()


def streaming_example():
    """流式输出示例 / Streaming Example"""
    print("=" * 50)
    print("Streaming Example / 流式输出示例")
    print("=" * 50)

    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Explain quantum computing in simple terms."}
        ],
        stream=True
    )

    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n")


def claude_example():
    """Claude模型调用示例 / Claude Model Example"""
    print("=" * 50)
    print("Claude Example / Claude模型示例")
    print("=" * 50)

    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[
            {"role": "user", "content": "Write a haiku about AI."}
        ],
        max_tokens=256
    )

    print(f"Model: {response.model}")
    print(f"Response: {response.choices[0].message.content}")
    print()


def gemini_example():
    """Gemini模型调用示例 / Gemini Model Example"""
    print("=" * 50)
    print("Gemini Example / Gemini模型示例")
    print("=" * 50)

    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "What are the latest advances in AI?"}
        ],
        max_tokens=1024
    )

    print(f"Model: {response.model}")
    print(f"Response: {response.choices[0].message.content}")
    print()


def multi_turn_example():
    """多轮对话示例 / Multi-turn Conversation Example"""
    print("=" * 50)
    print("Multi-turn Example / 多轮对话示例")
    print("=" * 50)

    messages = [
        {"role": "system", "content": "You are a coding assistant."},
        {"role": "user", "content": "What is Python?"},
        {"role": "assistant", "content": "Python is a high-level programming language known for its simplicity and readability."},
        {"role": "user", "content": "Can you show me a hello world example?"}
    ]

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        max_tokens=512
    )

    print(f"Response: {response.choices[0].message.content}")
    print()


if __name__ == "__main__":
    # 运行所有示例 / Run all examples
    # 取消注释以运行 / Uncomment to run
    # chat_completion_example()
    # streaming_example()
    # claude_example()
    # gemini_example()
    # multi_turn_example()

    print("🦅 BlueEagle AI Gateway - Python Examples")
    print("🌐 Official Site: https://ahg.codes")
    print("💡 Replace 'your-blueeagle-api-key' with your actual API key")
    print("💡 Uncomment the examples above to run them")
