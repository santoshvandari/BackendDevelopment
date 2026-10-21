# Async HTTP Requests
# GET Requests
import asyncio

import aiohttp


async def get_data(session: aiohttp.ClientSession, url):
    async with session.get(url) as response:
        print(f"Status : {response.status}")
        print(f"Result : {await response.json()}")


async def post_data(session: aiohttp.ClientSession, url, payload):
    async with session.post(url, data=payload) as response:
        print(f"Status : {response.status}")
        print(f"Result : {await response.json()}")


async def main():
    # Get Reqeust
    get_url = "https://jsonplaceholder.typicode.com/posts/1"
    post_url = "https://jsonplaceholder.typicode.com/posts"
    post_payload = {
        "title": "foo",
        "body": "bar",
        "userId": 1,
    }
    async with aiohttp.ClientSession() as session:
        await asyncio.gather(
            get_data(session=session, url=get_url),
            post_data(session=session, url=post_url, payload=post_payload),
        )


if __name__ == "__main__":
    asyncio.run(main())
