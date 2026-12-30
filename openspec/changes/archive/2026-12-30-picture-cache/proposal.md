# Pictures are optimised once

## Why

Every build encodes the same 2,360 pictures again: about 17 minutes in the checks, 15 in the image beside them, and about 10 in each deploy. OpenTodo's website had the same problem; with the pictures already there its build went from 15 minutes to about one.

## What changes

- The checks of main publish the pictures they optimised on the pre-release `image-cache`. The checks and the Dockerfile start from them and encode only new ones.
- Without them a build encodes all, as today.

## Out of scope

- What visitors download, and how Coolify deploys: it still builds the Dockerfile, with no variable.

No new dependency. The job that writes the release is the only one with that permission and installs nothing from npm.
