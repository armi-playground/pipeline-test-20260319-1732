use axum::{routing::get, Json, Router};
use serde::Serialize;
use std::time::Instant;
use tokio::sync::OnceCell;

static START_TIME: OnceCell<Instant> = OnceCell::const_new();

#[derive(Serialize)]
struct HealthResponse {
    status: String,
    uptime_seconds: u64,
    version: String,
}

#[derive(Serialize)]
struct Item {
    id: u32,
    name: String,
    description: String,
}

async fn health() -> Json<HealthResponse> {
    let start = START_TIME.get().unwrap();
    Json(HealthResponse {
        status: "ok".to_string(),
        uptime_seconds: start.elapsed().as_secs(),
        version: env!("CARGO_PKG_VERSION").to_string(),
    })
}

async fn list_items() -> Json<Vec<Item>> {
    Json(vec![
        Item {
            id: 1,
            name: "Widget".to_string(),
            description: "A useful widget".to_string(),
        },
        Item {
            id: 2,
            name: "Gadget".to_string(),
            description: "A handy gadget".to_string(),
        },
        Item {
            id: 3,
            name: "Doohickey".to_string(),
            description: "An essential doohickey".to_string(),
        },
    ])
}

#[tokio::main]
async fn main() {
    START_TIME.set(Instant::now()).unwrap();

    let app = Router::new()
        .route("/health", get(health))
        .route("/api/items", get(list_items));

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3001").await.unwrap();
    println!("Backend listening on http://localhost:3001");
    axum::serve(listener, app).await.unwrap();
}
