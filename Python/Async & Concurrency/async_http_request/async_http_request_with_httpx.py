import asyncio
import httpx


async def fetch_function(
    client: httpx.AsyncClient, url: str, method: str, payload: dict = None
):
    if method.upper() == "GET":
        return await client.get(url)
    return await client.post(url, json=payload)


async def get_data(client: httpx.AsyncClient, url: str):
    response = await fetch_function(client, url, method="GET")
    print(f"GET Status : {response.status_code}")
    print(f"GET Result : {response.json()}")


async def post_data(client: httpx.AsyncClient, url: str, payload: dict):
    response = await fetch_function(client, url, method="POST", payload=payload)
    print(f"POST Status : {response.status_code}")
    print(f"POST Result : {response.json()}")


async def main():
    get_url = "https://jsonplaceholder.typicode.com/posts/1"
    post_url = "https://jsonplaceholder.typicode.com/posts"
    post_payload = {
        "title": "foo",
        "body": "bar",
        "userId": 1,
    }

    async with httpx.AsyncClient() as client:
        await asyncio.gather(
            get_data(client, url=get_url),
            post_data(client, url=post_url, payload=post_payload),
        )


if __name__ == "__main__":
    asyncio.run(main())
