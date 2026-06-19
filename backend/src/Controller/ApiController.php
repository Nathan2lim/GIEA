<?php

namespace App\Controller;

use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApiController
{
    #[Route('/api/health', name: 'api_health', methods: ['GET'])]
    public function health(Connection $connection): JsonResponse
    {
        try {
            $connection->executeQuery('SELECT 1');
            $db = 'up';
        } catch (\Throwable $e) {
            $db = 'down';
        }

        return new JsonResponse([
            'status' => 'ok',
            'service' => 'giea-api',
            'database' => $db,
        ]);
    }

    #[Route('/api/hello', name: 'api_hello', methods: ['GET'])]
    public function hello(): JsonResponse
    {
        return new JsonResponse([
            'message' => "Bonjour depuis l'API GIEA 👋",
            'project' => 'GIEA POC',
        ]);
    }
}
