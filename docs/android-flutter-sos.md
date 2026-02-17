
# 2026 SOS Hybrid Protocol: Android/Flutter Node

To implement the "Incoming Call" style alarm on Android, use the following Flutter implementation.

## 1. Dependencies
Add to `pubspec.yaml`:
```yaml
firebase_messaging: ^14.7.10
flutter_local_notifications: ^17.1.2
vibration: ^1.8.4
audioplayers: ^5.2.1
```

## 2. Background Message Handler
```dart
Future<void> _firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  if (message.data['isSOS'] == 'true') {
    // Trigger System Alarm
    _playEmergencySiren();
    _startContinuousVibration();
  }
}
```

## 3. Emergency Screen Logic
```dart
class EmergencyScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Color(0xFFDC2626),
      body: Center(
        child: Column(
          children: [
            Icon(Icons.warning, color: Colors.white, size: 100),
            Text("SOS ACTIVE", style: TextStyle(fontWeight: FontWeight.black, fontSize: 40)),
            ElevatedButton(
              onPressed: () {
                _stopSiren();
                _stopVibration();
                Navigator.pop(context);
              },
              child: Text("ACKNOWLEDGE & STOP ALARM"),
            ),
          ],
        ),
      ),
    );
  }
}
```

## 4. Hardware Synchronization
- Ensure `siren.mp3` is placed in `android/app/src/main/res/raw/`.
- Use `FirebaseMessaging` topic subscription: `FirebaseMessaging.instance.subscribeToTopic('SOS');`.
