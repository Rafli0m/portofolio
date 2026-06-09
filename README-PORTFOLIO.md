# Rafli Maulana Portfolio Backend

This Laravel app serves the portfolio pages and handles contact messages.

## Laravel

- `GET /` renders the portfolio page.
- `GET /projects` renders project detail pages.
- `POST /contact` validates contact form input, stores it in SQLite, and returns JSON.

Contact messages are stored in the `contact_messages` table.

## Python

Laravel calls `python/portfolio_analyzer.py` from `App\Services\PythonPortfolioAnalyzer`.
The Python script reads contact payload JSON from stdin and returns:

- `category`
- `priority`
- `technologies`
- `summary`

Set the Python executable in `.env`:

```env
PYTHON_BINARY=python
```

## Run

```bash
php artisan serve --no-reload
```

Or run Laravel + Vite together:

```bash
composer run dev
```

Then open `http://127.0.0.1:8000`.
