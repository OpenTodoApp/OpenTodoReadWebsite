## MODIFIED Requirements

### Requirement: Deployed with Coolify
The repository SHALL build to one nginx image from its `Dockerfile`, listening on port 80, needing no variables, with the security headers of `nginx.conf`. Coolify SHALL deploy it at https://read.open-todo.app. The build SHALL start from the pictures the last build of main optimised, published by the checks, and SHALL encode only the ones it lacks; when they cannot be fetched it SHALL encode every picture and still succeed.

#### Scenario: A new deploy
- **WHEN** a change is merged to main
- **THEN** Coolify builds the Dockerfile and serves the new pages at read.open-todo.app

#### Scenario: A change without new pictures
- **WHEN** a change to the words is built
- **THEN** no picture is encoded again
