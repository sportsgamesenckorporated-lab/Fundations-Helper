# Fundations ITA • Beta 2.0
## iPhone / iPad pilot build • December 16, 2026

This is the original Beta 1.7 teacher web app upgraded for installation and classroom use. The original source was retained, including its existing curriculum/resources, teaching board, planning, assessments, printable materials, local backup, display presets, and independent practice. The new Letter Lab student app in the student/ directory is an independent, generic practice tool (not an official Wilson product); it has its own icon, manifest and offline worker.

### IMPORTANT: private teacher package
Do not publish this full teacher package to an unrestricted public website. It includes existing supplied curriculum and keyword-card material and teacher features intended for personal/authorized classroom use. Confirm your school's permissions for hosting and use. Do not put a student data backup into the hosted files directory. This app does not have authentication, encrypted application storage or a secure IEP record system. Do not enter student names, confidential IEP data, or other identifiable student information. Use district-approved storage and deployment only. The original teacher data storage keys are unchanged, but a new domain, browser or home-screen installation can have different storage. Export a backup from the previous build before updating. Restore only an appropriate anonymous test backup, and verify results.

## 1. Pilot the teacher app
1. Extract the full ZIP on your computer.
2. For desktop testing, open a terminal in the extracted folder and run:
   python -m http.server 8000
3. Go to http://localhost:8000/index.html in a current desktop browser. Localhost is for computer testing; it is not the iPad's address.
4. Click Classroom quick access, then Preview student app, to see the separate pupil interface.
5. For use on iPhone and iPad, deploy this extracted folder to an approved access-controlled HTTPS static host. Keep the files and folder structure together. No build or package installation is required. Don't expose the teacher package publicly. A download ZIP or local HTML preview is NOT an installable PWA by itself.

## 2. Deploy the student app on a separate origin
Use the separate Letter_Lab_Student_Beta_2_0.zip (or the contents of student/ in this package). This contains only original generic practice functionality, not the teacher curriculum documents or IEP UI. Prefer a different, district-approved HTTPS origin (a different hostname) for the student app to isolate storage and ensure teacher files are not accessible from pupil devices. Have your school IT approve deployment and home-screen web apps on managed iPads. The pupil app has no login, names, network sync, tracking scripts or calls to external services. It stores the last completed practice result locally and allows manual anonymous JSON export. Shared iPad results may belong to a previous user; don't treat them as an identified child's record. Clearing site data removes those results, and storage/cache can be reclaimed by iOS.

## 3. Install on each Apple device
1. Open the appropriate HTTPS website in Safari.
2. Tap Share (or the Page Menu, then Share, depending on Safari layout).
3. Tap Add to Home Screen. If available, turn on Open as Web App.
4. Tap Add.
5. Launch the new icon while online and wait for the "Offline cache ready" or "Offline ready" status. Quit and relaunch in airplane mode to confirm caching. A current browser may remove cache or storage, particularly after long inactivity; offline readiness is not a guarantee of permanent storage.
6. For school-managed devices, if the option is missing or blocked, ask your IT administrator about the district-approved web app distribution method.
Apple instructions:
https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios
https://support.apple.com/guide/ipad/turn-a-website-into-an-app-ipad8f1f7a29/ipados

## 4. Create a student practice assignment
1. Open the teacher app. Expand "Assign practice to an iPad · link / QR" in Classroom quick access.
2. Choose the activity, enter 2–40 unique letters/words and 1–30 rounds. For letter match or formation, enter individual lowercase letters.
3. Enter the approved student-only HTTPS app address, including the path to index.html if applicable.
4. Generate the assignment link and QR. Scan the QR code with the iPad Camera or copy/share the link. This is an activity setup link, NOT a live synchronized session. The fragment contains practice content only, not student names, profiles, or outcomes. The host must already be deployed and accessible.
5. The student opens the link and taps Start assignment. They get immediate feedback. A wrong response counts as another attempt; rounds advance only after a correct response. Handwriting is self-checked completion, not automatically graded.

## 5. Pilot verification checklist
Use anonymous dummy data only.
- Teacher app: install, close/reopen, test portrait and landscape, verify daily lesson, word building and printing, then test airplane-mode launch.
- Student app: install separately, scan an assignment QR, practice letter match and word building, and test airplane-mode launch.
- Test finger and Apple Pencil on the handwriting activity; verify clear and completion. Handwriting does not assess accuracy, stroke order or mastery.
- Verify anonymous local results on the same device and manual export. Teachers can review the result file; there is no automatic import into IEP trials.
- Confirm the school approves the device, origin, and data handling before any classroom use.

## Version limitations
Native App Store distribution is NOT part of this build. No live hosting or signed IPA is provided. The legacy Windows live classroom server tools are retained in the source but require their existing server backend; they do not work on static hosting. The new QR assignment flow is a standalone replacement for assignment launch only. Cross-device synchronization, live broadcasts, secure authentication, formal assessment integration, and audio are not implemented in the new pupil app. The QR generator is bundled locally without external services. Actual Apple Safari, Apple Pencil, service-worker offline behavior, home-screen installation, and the complete prior set of teacher activities still need real-device acceptance testing.
