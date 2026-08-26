# Future Additions

The current MVP stores only traffic analysis and signal optimization results.

As the project evolves, additional database models can be introduced to support advanced features.

---

## 1. RoadConfiguration

Purpose:
Store road-specific information permanently.

Fields:

- road_name
- road_length
- lane_count
- speed_limit

Benefits:

- Eliminates hardcoded road values
- Supports multiple intersections
- Simplifies road management

---

## 2. Vehicle

Purpose:
Store individual vehicle information received from simulation or real-time detection.

Fields:

- vehicle_id
- vehicle_type
- speed
- position
- arrival_time
- road_name

Benefits:

- Historical traffic analysis
- Vehicle movement tracking
- Improved analytics

---

## 3. Detection

Purpose:
Store YOLO/OpenCV detection results.

Fields:

- detection_id
- vehicle_type
- confidence_score
- timestamp
- bounding_box_coordinates

Benefits:

- Real-time object tracking
- Detection accuracy monitoring
- AI model performance evaluation

---

## 4. Intersection

Purpose:
Support multiple traffic junctions.

Fields:

- intersection_id
- intersection_name
- location

Benefits:

- Scalability
- City-wide traffic management
- Multi-junction deployment

---

## 5. SignalCycle

Purpose:
Store detailed signal cycle information.

Fields:

- cycle_id
- road_name
- green_time
- red_time
- timestamp

Benefits:

- Signal timing analysis
- Performance evaluation
- Historical signal records

---

## 6. EmergencyVehicle

Purpose:
Handle emergency vehicle prioritization.

Fields:

- emergency_id
- vehicle_type
- road_name
- detection_time
- priority_status

Benefits:

- Faster emergency response
- Intelligent signal override
- Public safety improvements

---

## 7. TrafficAlert

Purpose:
Store traffic-related alerts and incidents.

Fields:

- alert_id
- road_name
- alert_type
- severity
- timestamp

Examples:

- Heavy Congestion
- Road Block
- Accident
- Signal Failure

Benefits:

- Real-time notifications
- Improved traffic management

---

## 8. AnalyticsSummary

Purpose:
Store aggregated traffic statistics.

Fields:

- summary_id
- road_name
- average_density
- average_waiting_time
- peak_hour
- date

Benefits:

- Dashboard analytics
- Traffic trend analysis
- Decision-making support

---

## 9. User Management

Purpose:
Support administrative access.

Fields:

- user_id
- username
- email
- role

Benefits:

- Secure access control
- Multiple administrators
- Activity tracking

---

## 10. Camera Information

Purpose:
Store camera deployment details.

Fields:

- camera_id
- location
- status
- installation_date

Benefits:

- Camera monitoring
- Maintenance management
- Integration with YOLO/OpenCV

---

## Future Vision

The current MVP focuses on:

- Traffic Analysis
- Signal Optimization

Future versions can incorporate:

- YOLO Vehicle Detection
- OpenCV Vehicle Tracking
- Emergency Vehicle Prioritization
- Multi-Intersection Management
- Real-Time Traffic Alerts
- Historical Analytics
- AI-Based Traffic Prediction

