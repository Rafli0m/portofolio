<?php

namespace App\Services;

use Symfony\Component\Process\Process;

class PythonPortfolioAnalyzer
{
    public function analyze(array $payload): array
    {
        $script = base_path('python/portfolio_analyzer.py');
        $python = env('PYTHON_BINARY', 'python');

        if (! is_file($script)) {
            return $this->fallback();
        }

        try {
            $process = new Process([$python, $script]);
            $process->setInput(json_encode($payload, JSON_THROW_ON_ERROR));
            $process->setTimeout(5);
            $process->run();

            if (! $process->isSuccessful()) {
                return $this->fallback($process->getErrorOutput());
            }

            $decoded = json_decode($process->getOutput(), true);

            return is_array($decoded) ? $decoded : $this->fallback('Invalid Python JSON output');
        } catch (\Throwable $e) {
            return $this->fallback($e->getMessage());
        }
    }

    private function fallback(?string $reason = null): array
    {
        return [
            'category' => 'general',
            'priority' => 1,
            'technologies' => [],
            'summary' => 'Python analysis unavailable.',
            'error' => $reason,
        ];
    }
}
