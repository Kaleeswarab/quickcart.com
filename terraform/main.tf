provider "google" {
  project = "quickcart-123"
  region  = "us-central1"
}

resource "google_container_cluster" "gke" {
  name     = "quickcart-cluster"
  location = "us-central1"

  initial_node_count = 2
}
