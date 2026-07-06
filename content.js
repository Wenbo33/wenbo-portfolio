window.PORTFOLIO = {
  featured: [
    {
      id: "multimaterial-hand",
      number: "01",
      title: "Multi-Material Sensor-Ready Robotic Hand",
      category: "Mechanical Design · Original design",
      summary: "A compliant robotic hand developed through material, geometry, return-mechanism, and sensor-interface iterations.",
      hero: "assets/hand/multimaterial-hand.jpg",
      alt: "White multi-material robotic hand prototype with five articulated fingers",
      tags: ["TPU + PLA", "Compliant mechanisms", "Rapid prototyping"],
      objective: "Create a fabrication-aware hand architecture that supports compliant finger bending, passive return, and replaceable fingertip sensor modules.",
      contribution: [
        "Designed and iterated TPU and PLA finger structures.",
        "Improved interlocking between rigid and flexible regions for repeated bending.",
        "Developed a double-layer passive-return structure.",
        "Designed screw-fastened, heat-set-insert fingertip interfaces for interchangeable sensing modules, illustrated with a custom tilt-sensing module."
      ],
      approach: "The design evolved alongside the printing process. Geometry was revised to avoid inaccessible nozzle paths, strengthen rigid-flexible interfaces, and create a screw-fastened fingertip interface that supports interchangeable sensing modules.",
      outcome: "A full-hand prototype, a sensor-ready fingertip architecture, and a repeatable iteration workflow connecting CAD decisions, multi-material printing, and sensor integration.",
      media: [
        ["assets/hand/white-hand.webp", "Full prototype", "White multi-material prototype showing the modular fingertip architecture."],
        ["assets/hand/modular-tilt-sensor-interface.png", "Modular sensor interface", "CAD view of the replaceable fingertip module configured with Wenbo's tilt-sensing concept; the same screw-fastened interface supports interchangeable sensor modules."],
        ["assets/hand/green-cad.webp", "System CAD", "CAD view of Wenbo's hand architecture and actuator layout."],
        ["assets/hand/finger-iterations.png", "Finger iterations", "Prototype series used to evaluate geometry and bending behavior."]
      ]
    },
    {
      id: "tilt-sensor",
      number: "02",
      title: "Printable Capacitive Tilt-Sensing Platform",
      category: "Mechanical Design · Multi-material sensing",
      summary: "A 3D-printed capacitive tilt-sensing platform that combines a support-free liquid chamber with two conductive-electrode fabrication routes for later comparison.",
      hero: "assets/tilt/tilt-sensor-cad.jpeg",
      alt: "SolidWorks design of a circular capacitive tilt sensor with four interdigitated sensing regions",
      tags: ["5-axis deposition", "Electrifi + PLA", "Capacitive sensing"],
      objective: "Create a printable tilt-sensing platform with repeatable liquid motion, clean conductive traces, and an enclosed chamber that can be fabricated without internal support removal.",
      contribution: [
        "Iterated printed chamber configurations to move away from sharp-cornered regions that could retain liquid and delay sensor response.",
        "Designed a self-supporting enclosed chamber architecture that removes the need for internal support removal and reduces leakage-prone assembly interfaces.",
        "Developed a print-path program for the NeoTech 5-axis platform to dispense conductive liquid and form silver interdigitated electrode features.",
        "Fabricated a second set of interdigitated electrodes using Electrifi conductive filament with structural polymer, creating a comparable multi-material printing route.",
        "Prepared both fabrication routes for later comparison of trace quality, electrical continuity, repeatability, and capacitance response."
      ],
      approach: "The sensor is developed as one coupled design-and-fabrication workflow: chamber geometry guides liquid motion, CAD defines electrode placement, and two conductive-feature methods are applied to a common sensing concept. The first route uses NeoTech 5-axis conductive-liquid deposition; the second uses Electrifi conductive filament in a multi-material print. Their resulting electrode quality and sensing behavior will be compared in later tests.",
      outcome: "A support-free liquid-sensing architecture and two documented electrode-fabrication routes: 5-axis conductive-liquid deposition and Electrifi multi-material printing. The current prototypes establish a controlled basis for future capacitance and stability comparison.",
      media: [
        ["assets/tilt/tilt-sensor-cad.jpeg", "SolidWorks architecture", "Circular sensor concept showing the enclosed chamber and four interdigitated sensing regions."],
        ["assets/tilt/chamber-iteration-prototypes.jpg", "Chamber iterations", "Printed chamber components used to refine support-free geometry and central interface details."],
        ["assets/tilt/5axis-conductive-liquid-deposition.png", "5-axis conductive-liquid deposition", "Silver interdigitated electrode samples deposited with conductive liquid through the NeoTech 5-axis workflow."],
        ["assets/tilt/electrifi-filament-electrodes.jpg", "Electrifi electrode iteration", "Gold-toned interdigitated electrode samples printed with Electrifi conductive filament for comparison with the 5-axis deposition route."],
        ["assets/tilt/neotech-5axis-deposition.jpg", "NeoTech deposition setup", "NeoTech 5-axis additive-manufacturing setup used to execute conductive-material deposition on sensor prototypes."],
        ["assets/tilt/5axis-toolpath-generation.png", "5-axis toolpath generation", "NeoTech toolpath preview showing the nozzle path used to deposit an interdigitated electrode feature on the sensor substrate."],
        ["assets/tilt/interdigitated-layout.png", "Electrode toolpath layout", "Interdigitated electrode layout used to define sensing regions and conductive-material placement."],
        ["assets/tilt/printed-capacitor.jpeg", "Printed capacitor", "Multi-material printed capacitor prototype with interdigitated conductive traces."]
      ]
    },
    {
      id: "vision-hand",
      number: "03",
      title: "Vision-Controlled Cable-Driven Robotic Hand",
      category: "Robotics & Controls · System integration",
      summary: "A modified cable-driven hand connected to real-time webcam gesture tracking and safe, calibrated servo control.",
      hero: "assets/hand/vision-hand.jpg",
      alt: "Black cable-driven robotic hand with Arduino and servo electronics",
      tags: ["MediaPipe", "Arduino", "Teleoperation"],
      objective: "Build a responsive teleoperation pipeline that maps continuous human finger motion to a fabricated tendon-driven hand.",
      contribution: [
        "Modified and fabricated a cable-driven hand based on an open-source design for servo-driven cable actuation.",
        "Integrated Arduino Uno electronics and calibrated three tendon actuators.",
        "Developed MediaPipe and OpenCV tracking with serial command streaming.",
        "Implemented smoothing, non-blocking trajectories, and a safe-open timeout when tracking is lost."
      ],
      approach: "Webcam landmarks are converted into continuous curl estimates, mapped through per-finger calibration, smoothed, and sent to the microcontroller as servo targets.",
      outcome: "A working gesture-driven prototype validated through live webcam teleoperation.",
      media: [
        ["assets/hand/black-teleop-hand.webp", "Modified hand", "Cable-driven hand used for webcam teleoperation testing."],
        ["assets/hand/vision-demo.mp4", "Live demonstration", "Webcam-driven teleoperation demonstration.", "video"]
      ]
    },
    {
      id: "aerial-ground",
      number: "04",
      title: "Aerial–Ground Robot: Mechanical Architecture",
      category: "Mechanical Design · System architecture",
      summary: "A multi-mode aerial–ground platform designed to transition between flight, ground navigation, compact storage, and grasping configurations.",
      hero: "assets/aerial/multi-mode-transformation.png",
      alt: "Multi-mode transformation diagram showing flight, ground navigation, compact storage, tripod, and gripper configurations",
      tags: ["SolidWorks", "ANSYS", "GD&T"],
      objective: "Translate flight, ground mobility, folding, and grasping requirements into a coherent, manufacturable mechanical system.",
      contribution: [
        "Designed the full mechanical architecture and subsystem layouts in SolidWorks.",
        "Iterated packaging and interfaces around load paths and manufacturability.",
        "Performed ANSYS structural analysis and topology optimization on selected components.",
        "Released part and assembly drawings and conducted tolerance stack-up analysis."
      ],
      approach: "The platform was organized around coordinated mode transitions: deployable flight arms, ground locomotion, compact stowage, and a grasping configuration. Mechanical interfaces were defined across structure, actuation, electronics, and control packaging to keep each operating mode manufacturable and serviceable.",
      outcome: "A documented multi-mode architecture spanning transformation logic, SolidWorks system design, key component analysis, and manufacturing-ready drawings.",
      media: [
        ["assets/aerial/system-architecture.png", "SolidWorks design", "Original SolidWorks system-architecture model showing the overall structural layout and actuator packaging."],
        ["assets/aerial/engineering-drawing.png", "Assembly drawing", "Orthographic engineering drawing and system layout."],
        ["assets/aerial/fea-result.png", "Structural analysis", "ANSYS result used to evaluate a load-bearing component."]
      ]
    },
    {
      id: "linkage-pushing",
      number: "05",
      title: "Linkage-Driven Pushing Mechanism",
      category: "Mechanical Design · Motion validation",
      summary: "A compact linkage mechanism developed from kinematic layout through printed prototype assembly and motion validation.",
      hero: "assets/linkage/linkage-pushing-mechanism-preview.jpg",
      alt: "Linkage-driven pushing mechanism with gears and articulated linkages",
      tags: ["Linkage analysis", "SolidWorks Motion", "CNC + 3D printing"],
      objective: "Translate a specified pushing stroke and motion sequence into a compact linkage system suitable for rapid prototyping and fabrication.",
      contribution: [
        "Performed linkage analysis to define motion requirements and link lengths.",
        "Built a SolidWorks assembly model and used motion analysis to validate actuator-to-output behavior.",
        "Created a BOM and fabrication plan combining 3D-printed parts with CNC-machined structural components.",
        "Assembled and iterated the prototype to reinforce printed features and improve structural robustness."
      ],
      approach: "The mechanism couples an articulated linkage with a geared transmission to convert input motion into a controlled pushing trajectory. CAD motion studies and physical assembly were used together to evaluate the design.",
      outcome: "A functional prototype used to validate kinematics, fabrication strategy, and the relationship between input actuation and pushing motion.",
      media: [
        ["assets/linkage/linkage-pushing-mechanism.jpg", "Assembled prototype", "Linkage-driven pushing mechanism assembled from printed components, gears, and fasteners."],
        ["assets/linkage/linkage-toolpath-layout.png", "Toolpath layout", "Mastercam toolpath layout generated for machining linkage components."],
        ["assets/linkage/linkage-cam-simulation.png", "CAM simulation", "Machining simulation showing the programmed toolpaths and selected component features."],
        ["assets/linkage/linkage-motion-demo.mp4", "Motion demonstration", "Recorded prototype test showing the geared linkage converting input motion into the pushing cycle.", "video", "assets/linkage/linkage-motion-demo-poster.jpg"]
      ]
    },
    {
      id: "ur5e",
      number: "06",
      title: "UR5e Kinematics, IK & Trajectory Control",
      category: "Robotics & Controls · Simulation",
      summary: "Forward kinematics, iterative inverse kinematics, and trajectory tracking for a simulated UR5e spray-path task.",
      hero: "assets/ur5e/task-space-setup.png",
      alt: "MuJoCo simulation of a UR5e robot beside a circular green target path",
      tags: ["Newton IK", "PID", "MuJoCo"],
      objective: "Plan and track a constrained circular end-effector path while maintaining spray orientation toward a cylindrical target.",
      contribution: [
        "Implemented analytical forward kinematics from DH parameters.",
        "Validated the forward model against MuJoCo simulation.",
        "Implemented Newton-based inverse kinematics with orientation constraints.",
        "Applied joint-space PID control for end-effector trajectory tracking."
      ],
      approach: "The task is staged from orientation alignment to start-pose motion and circular path tracking. The desired frame is reconstructed along the curve so the tool remains directed toward the target.",
      outcome: "A simulation-based kinematics and control workflow, documented in a six-page technical report and video demonstration.",
      report: "assets/reports/ur5e-kinematics-report.pdf",
      media: [
        ["assets/ur5e/robot-model.png", "Simulation model", "UR5e model used for analytical and simulated validation."],
        ["assets/ur5e/circular-tracking.png", "Circular tracking", "Representative simulated pose during constrained path tracking."],
        ["assets/ur5e/task-space-setup.png", "Task-space setup", "Circular target path for the simulated spray task."]
      ]
    }
  ],
  robotics: [
    { title: "Two-Wheel Self-Balancing Robot", label: "Embedded control", summary: "STM32-based IMU attitude estimation and cascaded PID control for two-wheel self-balancing.", tags: ["STM32", "IMU / DMP", "Cascaded PID"], image: "assets/robotics/self-balancing-robot.jpg" },
    { title: "ROS2 GNSS/IMU Localization", label: "Sensor fusion", summary: "A ROS2 workflow combining GNSS and IMU measurements with calibration checks and Kalman filtering for localization analysis.", tags: ["ROS2", "GNSS + IMU", "Kalman filter"], image: "assets/robotics/magnetometer-calibration.png" },
    { title: "Optimal Control of Thermal Mixing System", label: "Control design", summary: "A Simulink plant model used to compare PID and LQR strategies for safe temperature tracking.", tags: ["MATLAB", "Simulink", "PID + LQR"], image: "assets/thermal/control-response.png" }
  ],
  experience: [
    { title: "Open CNC System Development", label: "Motion + manufacturing", summary: "Machine troubleshooting, drive-system sizing, G-code parsing, DDA/vector interpolation, and a Visual Basic HMI for trajectory visualization.", tags: ["CNC", "G-code", "DDA interpolation"], image: "assets/cnc/open-cnc-electrical-testing.jpg" },
    { title: "PLC & Industrial Automation", label: "Industrial controls", summary: "Ladder logic and electromechanical control exercises involving pneumatic/hydraulic circuits, motors, encoders, and gripper actuation.", tags: ["PLC", "Ladder logic", "Pneumatics"], image: "assets/automation/plc-pneumatic-training.jpg" }
  ]
};
