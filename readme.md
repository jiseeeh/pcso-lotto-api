# PCSO Lotto Results Scrapper API

> [!NOTE]  
> ~~If loading takes too long when you access the URL from the description, it is probably because the Render free tier services go into sleep mode during inactivity.~~

A small lotto results scrapper that can scrape lotto results from June 3, 2024 until today.

## Motivation

- ~~I want to try redis, but I haven't implemented it yet.~~
- ~~I want to try release-it~~

## Features

- Get results today
- Get results by date

## Run Locally

Clone the project

```bash
  git clone https://github.com/Jiseeeh/pcso-lotto-api
```

Go to the project directory

```bash
  cd pcso-lotto-api
```

Start docker and run

```bash
  docker compose up
```

## Environment Variables

This is only used for logging.

`NODE_ENV=dev`

This is only used for releasing.

`GITHUB_TOKEN`

To connect with redis

`REDIS_URL`

To what port the server will listen

`PORT`

## API Reference

> or see /api/v2/docs

### Get results today

```http
  GET /api/v2/results/today
```

### Get results by date

```http
  GET /api/v2/results/:date
```

| Parameter | Type     | Description                                                        | Sample value |
|:----------|:---------|:-------------------------------------------------------------------|:-------------|
| `date`    | `string` | **Required**. The date to fetch results, `june-3-2024` at earliest | april-6-2025 |

### v1

v1 has been removed and its links now return `410 Gone`. The last release that has it is [2.0.0](https://github.com/Jiseeeh/pcso-lotto-api/tree/2.0.0).

## Contributing

Contributions are always welcome!

## License

[MIT](https://choosealicense.com/licenses/mit/)
