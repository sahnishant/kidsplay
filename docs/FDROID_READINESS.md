# F-Droid readiness

Parent #352 and #307. App ID: com.kidsplay.app. Candidate store text is in fastlane/metadata/android/en-US/. It does not establish inclusion or an approved version.

- Verify https://f-droid.org/docs/Inclusion_Policy/ and the current https://f-droid.org/docs/Submitting_to_F-Droid_Quick_Start_Guide/ before submission.
- Use the exact accepted source tag, fixed versionCode/versionName, Node 22, JDK 21 and lockfile-backed Capacitor/Gradle generation. The existing signed workflow generates the Android project and applies native patches; first reproduce its **unsigned** release output in a clean environment and document required SDK/Gradle versions and dependency sources. No signing secrets belong in the recipe.
- Inspect all npm and Gradle transitive dependencies for FLOSS and source availability; verify build does not require proprietary or unpinned network-fetched binaries. Determine whether F-Droid can build from source using its own infrastructure.
- Clear shipped educational content, art, audio, attribution and privacy; record any applicable anti-features. Do not claim all content is MIT. Use rights-reviewed actual screenshots only.
- Choose signing/distribution strategy after physical acceptance and reproducibility proof. F-Droid may sign with its own key; upgrades between differently signed APKs require a distinct migration strategy. Do not share the maintainer key.
- Submit fdroiddata metadata only after those checks, using the application ID and verified tag. No submission, inclusion or partnership is claimed.

Reference: https://f-droid.org/docs/Build_Metadata_Reference/ and https://f-droid.org/docs/Reproducible_Builds/.
