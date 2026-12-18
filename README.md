# RNAPP

This React Native sample uses React Native 0.89.1, React 19.3 and Yarn Classic. Use Node 22.13+ on the 22.x line or a newer version supported by `package.json`.

```sh
yarn install --frozen-lockfile
yarn lint
yarn test --runInBand
yarn start
```

Run the platform command in another terminal.

* Android requires JDK 17 or 21, SDK Platform 37, Build Tools 37.0.0 and NDK 28.2.13676358. Run `yarn android`. The application ID remains `com.rnapp`. The minimum Android API level is 24.
* iOS requires Xcode 16.1 or newer and CocoaPods. Run `(cd ios && pod install)` followed by `yarn ios`. The deployment target is iOS 15.1.

Use React Native DevTools from Metro for debugging. The former Flipper integration has been retired. The sample Android signing configuration is for local development only.
