# Releasing

npm cannot unpublish a version after 72 hours, and a version number is never used twice.

## Before any release

The latest CI run on `main` is green in every job. A release is never pushed on a red or partial run.

## The first release (0.1.0)

npm allows Trusted Publishing only for a package that exists, so the first version is published by hand from a terminal with your security key.

1. Wait until the packages of `js`, then `css`, `icons` and `primitives` are on npm. Then:
   - in `package.json`, put `^0.1.0` in place of the `file:` links, and of each `>=0.0.0 <1.0.0` in `dependencies` and `peerDependencies` (a `0.2.0` may break), and run `npm install`;
   - in `.github/workflows`, delete the "Check out and build" step of every job;
   - in the README, take away that it is not released.
2. Run `npm run version-packages`, commit the result with `git commit -s`, and push to `main`. Wait for CI.
3. Make the repository public on GitHub. **This cannot be taken back in practice**: it must be public before publishing so npm package pages can link to it.
4. From a clean checkout of that commit:

   ```sh
   npm ci && npm run build && npm run check:packed
   npm login
   npm publish --access public --provenance=false
   ```

5. Let CI publish from now on:

   ```sh
   npm trust github @brishstack/ui --file release.yml --repository BrishStack/ui --allow-publish
   npm access set mfa=publish @brishstack/ui
   ```

6. `git tag v0.1.0 && git push origin v0.1.0`.

## Every release after that

1. Each pull request that changes the package adds a changeset (`npm run changeset`).
2. Run `npm run version-packages`, commit with sign-off, and push to `main`.
3. When CI passes, the release workflow publishes with provenance and tags it.
