"use strict";

// Kho spmallick/learnopencv: mã nguồn đi kèm các bài trên blog LearnOpenCV.
// Danh sách lấy theo bảng trong README ở commit ec03f16 (mới nhất trước), chỉ giữ bài
// có thư mục mã nguồn trong repo, cộng 13 thư mục có mã nhưng README không liệt kê.
// Hai mục trong README trỏ tới thư mục không còn tồn tại nên bị bỏ. Tên bài giữ nguyên
// tiếng Anh như trên blog. Nhóm do chúng tôi xếp theo chủ đề.
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/spmallick/learnopencv";
  const code = `${repo}/tree/master/`;
  const blog = "https://learnopencv.com/";

  const groups = [
    {
      id: "detection",
      name: "Phát hiện đối tượng",
      about:
        "Các đời YOLO, DETR, RF-DETR, Faster R-CNN và RetinaNet: đọc paper, chạy thử và tinh chỉnh trên dữ liệu riêng.",
      tracks: ["cv"],
    },
    {
      id: "segmentation",
      name: "Phân đoạn ảnh",
      about:
        "SAM, U-Net, DeepLab, Mask R-CNN, phân đoạn ảnh y khoa và tách nền.",
      tracks: ["cv"],
    },
    {
      id: "pose",
      name: "Khuôn mặt, tư thế và cử chỉ",
      about:
        "Phát hiện và nhận diện khuôn mặt, điểm mốc, ước lượng tư thế người và điều khiển bằng cử chỉ với MediaPipe.",
      tracks: ["cv"],
    },
    {
      id: "3d",
      name: "3D, độ sâu và thị giác lập thể",
      about:
        "Hiệu chỉnh camera, thị giác lập thể, ước lượng độ sâu, SLAM, NeRF và Gaussian Splatting.",
      tracks: ["cv"],
    },
    {
      id: "video",
      name: "Video, theo vết và luồng quang học",
      about:
        "Đọc và ghi video, theo vết đối tượng, luồng quang học, nhận dạng hành động và model video như V-JEPA 2.",
      tracks: ["cv"],
    },
    {
      id: "classic",
      name: "Xử lý ảnh, OCR và ứng dụng OpenCV",
      about:
        "Ngưỡng, biên, contour, căn chỉnh ảnh, HDR, đọc QR, OCR, cài đặt OpenCV và các trò chơi nhỏ viết bằng OpenCV.",
      tracks: ["cv"],
    },
    {
      id: "training",
      name: "Huấn luyện và phân loại ảnh",
      about:
        "PyTorch, Keras và TensorFlow từ cơ bản: CNN, transfer learning, học tự giám sát, theo dõi thí nghiệm và giải thích model.",
      tracks: ["dl", "cv"],
    },
    {
      id: "deploy",
      name: "Suy luận và triển khai",
      about:
        "OpenCV DNN, TensorRT, OpenVINO, ONNX, CUDA, lượng tử hóa và chạy model trên thiết bị biên.",
      tracks: ["sys", "cv"],
    },
    {
      id: "vlm",
      name: "Mô hình thị giác–ngôn ngữ",
      about:
        "CLIP, Grounding DINO, YOLOE, Qwen-VL, Moondream và tinh chỉnh VLM cho tác vụ thị giác, y khoa và OCR.",
      tracks: ["gen", "cv", "llm"],
    },
    {
      id: "genai",
      name: "AI tạo sinh",
      about:
        "Autoencoder, GAN, mô hình khuếch tán, Stable Diffusion, FLUX, ControlNet và sinh video.",
      tracks: ["gen"],
    },
    {
      id: "llm",
      name: "LLM, NLP, RAG và agent",
      about:
        "Transformer, BERT, T5, tinh chỉnh LLM, cơ sở dữ liệu vector, các kiểu RAG và agent với LangGraph.",
      tracks: ["llm", "rag"],
    },
    {
      id: "speech",
      name: "Giọng nói",
      about:
        "Nhận dạng giọng nói, tách người nói và tinh chỉnh Whisper.",
      tracks: ["audio"],
    },
    {
      id: "robotics",
      name: "Robot và xe tự hành",
      about:
        "ROS 2, SLAM với LiDAR, ADAS, mô phỏng Carla, drone và model VLA điều khiển robot.",
      tracks: ["robot"],
    },
    {
      id: "other",
      name: "Công cụ và tổng hợp",
      about:
        "Tổng hợp paper CVPR và vài công cụ tiện dụng.",
      tracks: ["cv"],
    },
  ];

  // Mã|nhóm|thư mục trong repo|đường dẫn bài viết|tên bài.
  const items = `
V001|detection|opencv5-yolo26-use-cases|opencv-5-object-detection-use-cases/|OpenCV 5 Object Detection Use Cases: Traffic Counting, Parking Monitoring and Safety Zones
V002|detection|opencv5-yolo26-football-cpp|opencv-5-cpp-object-detection-yolo26/|Object Detection with OpenCV 5 in C++: YOLO26 Pose and Segmentation
V003|detection|Fine-Tuning-YOLO26-Models-Custom-Dataset|how-to-fine-tune-yolo26-for-safety-gear-and-sign-language-detection/|How to Fine-Tune YOLO26 for Safety Gear and Sign Language Detection
V004|detection|YOLO26-NMS-Free-Demo|yolo26-nms-free-inference/|Breaking the Bottleneck: Achieving Native NMS-Free Inference with YOLO26
V005|detection|Inference_RF-DETR_YOLO26_RT-DETR|yolov26-real-time-deployment/|YOLOv26: An Object Detector Built for Real-Time Deployment
V006|detection|Fine-tuning-RF-DETR|rf-detr-object-detection/|Fine-tuning RF-DETR
V007|detection|yolo11-on-raspberry-pi|yolo11-on-raspberry-pi/|YOLO11 on Raspberry Pi: Optimizing Object Detection for Edge Devices
V008|detection|Fine-Tuning-YOLOv12-Comparison-With-YOLOv11-And-YOLOv7-Based-Darknet|fine-tuning-yolov12/|Fine Tuning YOLOv12 Comparison With YOLOv11 And YOLOv7 Based Darknet
V009|detection|finetuning-retinanet|finetuning-retinanet|FineTuning RetinaNet for Wildlife Detection with PyTorch: A Step-by-Step Tutorial
V010|detection|YOLOv12|yolov12|YOLOv12: Attention Meets Speed
V011|detection|DETR-Overview_and_Inference|detr-overview-and-inference/|DETR: Overview and Inference
V012|detection|YOLO11|yolo11/|YOLO11: Faster Than You Can Imagine!
V013|detection|Object-Detection-on-Edge-Devices|object-detection-on-edge-device|Object Detection on Edge Device - OAK-D-Lite
V014|detection|Fine-Tuning-YOLOv10-Models-Custom-Dataset|fine-tuning-yolov10/|Fine-Tuning YOLOv10 Models on Custom Dataset
V015|detection|YOLOv10|yolov10/|YOLOv10: The Dual-Head OG of YOLO Series
V016|detection|Fine-tuning-Faster-R-CNN-on-SeaRescue-Dataset|fine-tuning-faster-r-cnn/|Fine-tuning Faster R-CNN on Sea Rescue Dataset
V017|detection|Fine-Tuning-YOLOv9-Models-Custom-Dataset|fine-tuning-yolov9/|Fine-Tuning YOLOv9 on Custom Dataset
V018|detection|YOLOv9-Advancing-the-YOLO-Legacy|yolov9-advancing-the-yolo-legacy/|YOLOv9: Advancing the YOLO Legacy
V019|detection|YOLO-Loss-Functions-Part2|yolo-loss-function-gfl-vfl-loss/|YOLO Loss Function Part 2: GFL and VFL Loss
V020|detection|YOLO-Loss-Functions-Part1|yolo-loss-function-siou-focal-loss/|YOLO Loss Function Part 1: SIoU and Focal Loss
V021|detection|Comparing-KerasCV-YOLOv8-Models-on-the-Global-Wheat-Data-2020|comparing-kerascv-yolov8-models/|Comparing KerasCV YOLOv8 Models on the Global Wheat Data 2020
V022|detection|Object-Detection-using-KerasCV-YOLOv8|object-detection-using-kerascv-yolov8/|Object Detection using KerasCV YOLOv8
V023|detection|Weighted-Boxes-Fusion-in-Object-Detection|weighted-boxes-fusion/|Weighted Boxes Fusion in Object Detection: A Comparison with Non-Maximum Suppression
V024|detection|Exploring-Slicing-Aided-Hyper-Inference|slicing-aided-hyper-inference/|Exploring Slicing Aided Hyper Inference for Small Object Detection
V025|detection|Train-YOLO-NAS-on-Custom-Dataset|train-yolo-nas-on-custom-dataset/|Train YOLO NAS on Custom Dataset
V026|detection|YOLO-NAS_Introduction|yolo-nas/|YOLO-NAS: New Object Detection Model Beats YOLOv6 & YOLOv8
V027|detection|Train-YOLOv8-on-Custom-Dataset-A-Complete-Tutorial|train-yolov8-on-custom-dataset/|Train YOLOv8 on Custom Dataset – A Complete Tutorial
V028|detection|Ultralytics-YOLOv8-State-of-the-Art-YOLO-Models|ultralytics-yolov8/|Ultralytics YOLOv8: State-of-the-Art YOLO Models
V029|detection|YoloR-paper-explanation-analysis|yolor-paper-explanation-inference-an-in-depth-analysis/|YoloR - Paper Explanation & Inference -An In-Depth Analysis
V030|detection|FCOS-Inference-using-PyTorch|fcos-anchor-free-object-detection-explained/|FCOS - Anchor Free Object Detection Explained
V031|detection|YOLOv6-Custom-Dataset-Training-Underwater-Trash-Detection|yolov6-custom-dataset-training/|YOLOv6 Custom Dataset Training – Underwater Trash Detection
V032|detection|centernet-with-tf-hub|centernet-anchor-free-object-detection-explained/|CenterNet: Objects as Points – Anchor-free Object Detection Explained
V033|detection|YOLOv6-Object-Detection-Paper-Explanation-and-Inference|yolov6-object-detection/|YOLOv6 Object Detection – Paper Explanation and Inference
V034|detection|YOLOX-Object-Detection-Paper-Explanation-and-Custom-Training|yolox-object-detector-paper-explanation-and-custom-training/|YOLOX Object Detector Paper Explanation and Custom Training
V035|detection|Fine-Tuning-YOLOv7|fine-tuning-yolov7-on-custom-dataset/|Fine Tuning YOLOv7 on Custom Dataset
V036|detection|YOLOv7-Object-Detection-Paper-Explanation-and-Inference|yolov7-object-detection-paper-explanation-and-inference/|YOLOv7 Object Detection Paper Explanation and Inference
V037|detection|Pothole-Detection-using-YOLOv4-and-Darknet|pothole-detection-using-yolov4-and-darknet/|Pothole Detection using YOLOv4 and Darknet
V038|detection|Intersection-over-Union-IoU-in-Object-Detection-and-Segmentation|intersection-over-unioniou-in-object-detection-and-segmentation/|Intersection over Union(IoU)-in Object Detection and Segmentation
V039|detection|Custom-Object-Detection-Training-using-YOLOv5|custom-object-detection-training-using-yolov5/|Custom Object Detection Training using YOLOv5
V040|detection|Object-Detection-using-YOLOv5-and-OpenCV-DNN-in-CPP-and-Python|object-detection-using-yolov5-and-opencv-dnn-in-c-and-python/|Object Detection using Yolov5 and OpenCV DNN (C++/Python)
V041|detection|ALPR|automatic-license-plate-recognition-using-deep-learning/|Automatic License Plate Recognition using Python
V042|detection|Plastic-Waste-Detection-with-Deep-Learning|plastic-waste-detection-with-deep-learning/|Plastic Waste Detection with Deep Learning
V043|detection|Non-Maximum-Suppression|non-maximum-suppression-theory-and-implementation-in-pytorch|Non Maximum Suppression: Theory and Implementation in PyTorch
V044|detection|Classification-with-localization-convert-any-keras-classifier-into-a-detector/README.md|classification-with-localization/|Classification With Localization: Convert any keras Classifier to a Detector
V045|detection|PyTorch-faster-RCNN|faster-r-cnn-object-detection-with-pytorch|PyTorch for Beginners: Faster R-CNN Object Detection with PyTorch
V046|detection|YOLOv3-Training-Snowman-Detector|training-yolov3-deep-learning-based-custom-object-detector/|Training YOLOv3 : Deep Learning based Custom Object Detector
V047|detection|ObjectDetection-YOLO|deep-learning-based-object-detection-using-yolov3-with-opencv-python-c/|Deep Learning based Object Detection using YOLOv3 with OpenCV ( Python / C++ )
V048|detection|Keras-Object-Detection-TensorFlow-Hub||Object Detection with TensorFlow Hub in Keras
V049|detection|Snowman-Detector-using-YOLOv5||Snowman Detector using YOLOv5
V050|segmentation|SAM-3|sam-3-whats-new/|SAM-3: What’s New, How It Works, and Why It Matters
V051|segmentation|RF_DETR_Segmentation_Demo|rf-detr-segmentation-real-time-detection-instance-segmentation-guide/|RF-DETR Segmentation: Real-Time Detection & Instance Segmentation Guide
V052|segmentation|YOLO26-instance-segmentation|yolo26-instance-segmentation-pixel-perfect-ai-at-real-time-speed/|YOLO26 Instance Segmentation: Pixel-Perfect AI at Real-Time Speed
V053|segmentation|medsam2-explained|medsam2-explained/|MedSAM2 Explained: One Prompt to Segment Anything in Medical Imaging
V054|segmentation|MatAnyone-Explained-Consistent-Memory-for-Better-Video-Matting|matanyone-for-better-video-matting/|MatAnyone Explained: Consistent Memory for Better Video Matting
V055|segmentation|finetuning-sam2|finetuning-sam2/|Finetuning SAM2 for Leaf Disease Segmentation
V056|segmentation|Training_3D_U-Net_Brain_Tumor_Seg|3d-u-net-brats/|Training 3D U-Net for Brain Tumor Segmentation (BraTS-GLI)
V057|segmentation|Exploring-DINO-dino-road-segmentation|fine-tune-dino-self-supervised-learning-segmentation/|Exploring DINO: Self-Supervised Transformers for Road Segmentation with ResNet50 and U-Net
V058|segmentation|SAM_2_Segment_Anything_Model_2|sam-2/|SAM 2 – Promptable Segmentation for Images and Videos
V059|segmentation|Efficient-Background-Removal-using-U2-Net|u2-net-image-segmentation/|Enhancing Image Segmentation using U2-Net: An Approach to Efficient Background Removal
V060|segmentation|YOLOv9-Instance-Segmentation-on-Medical-Dataset|yolov9-instance-segmentation-on-medical-dataset/|YOLOv9 Instance Segmentation on Medical Dataset
V061|segmentation|Semantic-Segmentation-using-KerasCV-with-DeepLabv3-Plus|kerascv-deeplabv3-plus-semantic-segmentation/|Semantic Segmentation using KerasCV DeepLabv3+
V062|segmentation|Medical-Image-Segmentation-Using-HuggingFace-&-PyTorch|medical-image-segmentation/|Medical Image Segmentation
V063|segmentation|Introduction-to-PaddlePaddle|paddlepaddle/|Getting Started with PaddlePaddle: Exploring Object Detection, Segmentation, and Keypoints
V064|segmentation|Train-YOLOv8-Instance-Segmentation-on-Custom-Data|train-yolov8-instance-segmentation/|Train YOLOv8 Instance Segmentation on Custom Data
V065|segmentation|Segment-Anything-A-Foundation-Model-for-Image-Segmentation|segment-anything/|Segment Anything – A Foundation Model for Image Segmentation
V066|segmentation|Getting-Started-with-YOLOv5-Instance-Segmentation|getting-started-with-yolov5-instance-segmentation/|Getting Started with YOLOv5 Instance Segmentation
V067|segmentation|The-ultimate-guide-to-deeplabv3|deeplabv3-ultimate-guide/|The Ultimate Guide To DeepLabv3 - With PyTorch Inference
V068|segmentation|Document-Scanner-Custom-Semantic-Segmentation-using-PyTorch-DeepLabV3|custom-document-segmentation-using-deep-learning/|Document Scanner: Custom Semantic Segmentation using PyTorch-DeepLabV3
V069|segmentation|Background-Subtraction|background-subtraction-with-opencv-and-bgs-libraries/|Background Subtraction with OpenCV and BGS Libraries
V070|segmentation|FBAMatting|image-matting-with-state-of-the-art-method-f-b-alpha-matting/|Image Matting with state-of-the-art Method “F, B, Alpha Matting”
V071|segmentation|app-seperation-semseg|applications-of-foreground-background-separation-with-semantic-segmentation/|Applications of Foreground-Background separation with Semantic Segmentation
V072|segmentation|PyTorch-Mask-RCNN|mask-r-cnn-instance-segmentation-with-pytorch/|PyTorch for Beginners: Mask R-CNN Instance Segmentation with PyTorch
V073|segmentation|PyTorch-Segmentation-torchvision|pytorch-for-beginners-semantic-segmentation-using-torchvision/|PyTorch for Beginners: Semantic Segmentation using torchvision
V074|segmentation|InvisibilityCloak|invisibility-cloak-using-color-detection-and-segmentation-with-opencv/|Invisibility Cloak using Color Detection and Segmentation with OpenCV
V075|segmentation|Mask-RCNN|deep-learning-based-object-detection-and-instance-segmentation-using-mask-r-cnn-in-opencv-python-c/|Deep learning based Object Detection and Instance Segmentation using Mask R-CNN in OpenCV (Python / C++)
V076|segmentation|Keras-Segmentation-TensorFlow-Hub||A Step-by-Step Tutorial on Image Segmentation using Tensorflow Hub
V077|pose|OpenPose|deep-learning-based-human-pose-estimation-using-opencv-cpp-python/|Human Pose Estimation with OpenCV (C++ and Python)
V078|pose|FaceDetectionComparison|face-detection-opencv-dlib-and-deep-learning-c-python/|Face Detection with OpenCV and Dlib (C++ and Python)
V079|pose|HeadPose|head-pose-estimation-using-opencv-and-dlib/|Head Pose Estimation with OpenCV
V080|pose|FaceAverage|average-face-opencv-c-python-tutorial/|Average Face with OpenCV: C++ and Python Tutorial
V081|pose|YOLO26_Keypoint_Estimation|yolo26-pose-estimation-tutorial/|YOLO26 Keypoint Estimation: Real-Time Pose Estimation with Ultralytics
V082|pose|FaceBlurPixelate|face-blur-pixelation-opencv-yunet/|Real-Time Face Blur and Pixelation with OpenCV YuNet
V083|pose|Sapiens-Human-Vision-Model-Meta|sapiens-human-vision-models|Sapiens: Foundation for Human Vision Models by Meta
V084|pose|YOLO-NAS-Pose|yolo-nas-pose|YOLO-NAS Pose
V085|pose|Fine-tuning-YOLOv8-Pose-Models-for-Animal-Pose-Estimation|animal-pose-estimation/|Fine-tuning YOLOv8 Pose Models for Animal Pose Estimation
V086|pose|Facial-Emotion-Recognition|facial-emotion-recognition/|Facial Emotion Recognition
V087|pose|Object-Keypoint-Similarity-in-Keypoint-Detection|object-keypoint-similarity/|Object Keypoint Similarity in Keypoint Detection
V088|pose|AI-Fitness-Trainer-Using-MediaPipe-Analyzing-Squats|ai-fitness-trainer-using-mediapipe/|AI Fitness Trainer using MediaPipe: Squats Analysis
V089|pose|YOLOv7-Pose-vs-MediaPipe-in-Human-Pose-Estimation|yolov7-pose-vs-mediapipe-in-human-pose-estimation/|YOLOv7 Pose vs MediaPipe in Human Pose Estimation
V090|pose|Driver-Drowsiness-detection-using-Mediapipe-in-Python|driver-drowsiness-detection-using-mediapipe-in-python/|Driver Drowsiness Detection Using Mediapipe In Python
V091|pose|CenterStage|Center-Stage-for-zoom-call-using-mediapipe/|Center Stage for Zoom Calls using MediaPipe
V092|pose|zoom-gestures|gesture-control-in-zoom-call-using-mediapipe/|Gesture Control in Zoom Call using Mediapipe
V093|pose|Create-AR-filters-using-Mediapipe|create-snapchat-instagram-filters-using-mediapipe/|Create Snapchat/Instagram filters using Mediapipe
V094|pose|Posture-analysis-system-using-MediaPipe-Pose|building-a-body-posture-analysis-system-using-mediapipe/|Building a Poor Body Posture Detection and Alert System using MediaPipe
V095|pose|Introduction-to-MediaPipe|introduction-to-mediapipe/|Introduction to MediaPipe
V096|pose|PyTorch-Keypoint-RCNN|human-pose-estimation-using-keypoint-rcnn-in-pytorch/|Human Pose Estimation using Keypoint RCNN in PyTorch
V097|pose|Playing-Chrome-TRex-Game-with-Facial-Gestures|playing-chromes-t-rex-game-with-facial-gestures/|Playing Chrome's T-Rex Game with Facial Gestures
V098|pose|Face-Recognition-with-ArcFace|face-recognition-with-arcface/|Face Recognition with ArcFace
V099|pose|Training_a_custom_hand_detector_with_dlib|training-a-custom-object-detector-with-dlib-making-gesture-controlled-applications/|Training a Custom Object Detector with DLIB & Making Gesture Controlled Applications
V100|pose|FaceMaskOverlay|using-facial-landmarks-for-overlaying-faces-with-masks/|Using Facial Landmarks for Overlaying Faces with Medical Masks
V101|pose|AgeGender|age-gender-classification-using-opencv-deep-learning-c-python/|Gender & Age Classification using OpenCV Deep Learning ( C++/Python )
V102|pose|HandPose|hand-keypoint-detection-using-deep-learning-and-opencv/|Hand Keypoint Detection using Deep Learning and OpenCV
V103|pose|OpenPose-Multi-Person|multi-person-pose-estimation-in-opencv-using-openpose/|Multi-Person Pose Estimation in OpenCV using OpenPose
V104|pose|FacialLandmarkDetection|facemark-facial-landmark-detection-using-opencv/|Facemark : Facial Landmark Detection using OpenCV
V105|pose|ReconstructFaceUsingEigenFaces|face-reconstruction-using-eigenfaces-cpp-python/|Face Reconstruction using EigenFaces (C++/Python)
V106|pose|EigenFace|eigenface-using-opencv-c-python/|Eigenface using OpenCV (C++/Python)
V107|pose|RedEyeRemover|automatic-red-eye-remover-using-opencv-cpp-python/|Automatic Red Eye Remover using OpenCV (C++ / Python)
V108|pose|FaceSwap|face-swap-using-opencv-c-python/|Face Swap using OpenCV ( C++ / Python )
V109|pose|FaceMorph|face-morph-using-opencv-cpp-python/|Face Morph Using OpenCV — C++ / Python
V110|pose|FacialAttractiveness|computer-vision-for-predicting-facial-attractiveness/|Computer Vision for Predicting Facial Attractiveness
V111|pose|RF-DETR-Keypoint-vs-YOLO26-Pose||RF-DETR Keypoint vs YOLO26 Pose
V112|3d|Depth-Pro-2-Refocus-Fast|depth-pro-2-refocus/|Click to Refocus Images with Depth Pro 2 and OpenCV
V113|3d|Yolo26-depth-estimation|yolo26-depth-estimation-metric-monocular-depth-and-what-you-can-build-with-it/|YOLO26 Depth Estimation: Metric Monocular Depth and What You Can Build With It
V114|3d|VGGT-vs-VGGT-Omega-3D-Reconstruction|vggt-vs-vggt-%cf%89-vggt-omega-a-complete-guide-to-feed-forward-3d-reconstruction/|VGGT vs. VGGT-Ω (VGGT-Omega): A Complete Guide to Feed-Forward 3D Reconstruction
V115|3d|RotationMatrixToEulerAngles|rotation-matrix-to-euler-angles/|Rotation Matrix to Euler Angles
V116|3d|Depth-Perception-Using-Stereo-Camera|depth-perception-using-stereo-camera-python-c/|Stereo Camera Depth Estimation with OpenCV (Python and C++)
V117|3d|UnderstandingLensDistortion|understanding-lens-distortion/|Understanding Lens Distortion
V118|3d|Homography|homography-examples-using-opencv-python-c/|Homography Examples Using OpenCV (Python and C++)
V119|3d|CameraCalibration|camera-calibration-using-opencv/|Camera Calibration using OpenCV
V120|3d|Decoding-Virats-Flick-Shot|decoding-virat-kohlis-flick-shot-ai-based-3d-motion-reconstruction/|Decoding Virat Kohli's Flick Shot: AI-Based 3D Motion Reconstruction
V121|3d|Image_GS_Adaptive_Image_Reconstruction_using_2D_Gaussians|image-gs-image-reconstruction-using-2d-gaussians/|Image-GS: Adaptive Image Reconstruction using 2D Gaussians
V122|3d|2D_Gaussian_Splatting_Geometrically_Accurate_Radiance_Field_Reconstruction|2d-gaussian-splatting-2dgs/|2D Gaussian Splatting: Geometrically Accurate Radiance Field Reconstruction
V123|3d|Iterative-Closest-Point-ICP|iterative-closest-point-icp-explained/|Iterative Closest Point (ICP) Algorithm Explained
V124|3d|MASt3R-SLAM|mast3r-slam-realtime-dense-slam-explained/|MASt3R-SLAM: Real-Time Dense SLAM with 3D Reconstruction Priors
V125|3d|VGGT-3D-Reconstruction|vggt-visual-geometry-grounded-transformer-3d-reconstruction/|VGGT: Visual Geometry Grounded Transformer – For Dense 3D Reconstruction
V126|3d|MASt3R-SfM-3D-Reconstruction-Image-Matching|mast3r-sfm-grounding-image-matching-3d/|MASt3R and MASt3R-SfM Explanation: Image Matching and 3D Reconstruction
V127|3d|DUSt3R-Dense-3D-Reconstruction|dust3r-geometric-3d-vision/|DUSt3R: Geometric 3D Vision Made Easy : Explanation and Results
V128|3d|Object-Insertion-in-Gaussian-Splatting|object-insertion-in-gaussian-splatting/|Object Insertion in Gaussian Splatting: Paper Explained and Training Code for MCMC and Bilateral Grid
V129|3d|DepthPro-Monocular-Metric-Depth|depth-pro-monocular-metric-depth|Depth Pro: Sharp Monocular Metric Depth
V130|3d|3D-Gaussian-Splatting-Code|3d-gaussian-splatting/|3D Gaussian Splatting Paper Explanation: Training Custom Datasets with NeRF-Studio Gsplats
V131|3d|Annotated-NeRF|annotated-nerf-pytorch/|The Annotated NeRF : Training on Custom Dataset from Scratch in Pytorch
V132|3d|Feature-Matching-Using-Neural-Networks|feature-matching/|Introduction to Feature Matching Using Neural Networks
V133|3d|Depth-Anything|deciphering-llms/|Depth Anything: Accelerating Monocular Depth Perception
V134|3d|OAK-DepthAi-Pipeline-Overview|depthai-pipeline-overview-creating-a-complex-pipeline/|DepthAI Pipeline Overview: Creating a Complex Pipeline
V135|3d|OAK-Object-Detection-with-Depth|object-detection-with-depth-measurement-with-oak-d/|Object detection with depth measurement using pre-trained models with OAK-D
V136|3d|Disparity-Estimation-Using-Deep-Learning|disparity-estimation-using-deep-learning/|Disparity Estimation using Deep Learning
V137|3d|oak-getting-started|stereo-vision-and-depth-estimation-using-opencv-ai-kit/|Stereo Vision and Depth Estimation using OpenCV AI Kit
V138|3d|oak-getting-started|introduction-to-opencv-ai-kit-and-depthai/|Introduction to OpenCV AI Kit and DepthAI
V139|3d|stereo-camera|making-a-low-cost-stereo-camera-using-opencv/|Making A Low-Cost Stereo Camera Using OpenCV
V140|3d|EpipolarGeometryAndStereoVision|introduction-to-epipolar-geometry-and-stereo-vision/|Introduction to Epipolar Geometry and Stereo Vision
V141|3d|Anti-Spoofing-Face-Recognition-with-OAK-D||Anti-Spoofing Face Recognition System using OAK-D and DepthAI
V142|3d|oakd-social-distance-monitor||Social Distance Monitoring using OpenCV AI Kit with Depth ( OAK-D )
V143|video|tracking|object-tracking-using-opencv-cpp-python/|Object Tracking using OpenCV (C++/Python)
V144|video|VideoReadWriteDisplay|read-write-and-display-a-video-using-opencv-cpp-python/|Read, Write and Display a Video using OpenCV
V145|video|Optical-Flow-in-OpenCV|optical-flow-in-opencv/|Optical Flow in OpenCV: Sparse and Dense Methods
V146|video|VideoStabilization|video-stabilization-using-point-feature-matching-in-opencv/|Video Stabilization Using Point Feature Matching in OpenCV
V147|video|FPS|how-to-find-frame-rate-or-frames-per-second-fps-in-opencv-python-cpp/|How to find frame rate or frames per second (fps) in OpenCV ( Python / C++ ) ?
V148|video|Roboflow_Trackers_Demo|multi-object-tracking-with-roboflow-trackers-and-opencv/|Multi-Object Tracking with Roboflow Trackers and OpenCV
V149|video|VJEPA-2-Video-Classification|optimizing-vjepa-2-in-real-time-video-classification/|Optimizing VJEPA-2: Tackling Latency & Context in Real-Time Video Classification Scripts
V150|video|vjepa-2|?p=73731&preview_id=73731&preview_nonce=beb70ccf8e&preview=true#heading-7|V-JEPA 2: Meta’s Breakthrough in AI for the Physical World
V151|video|YOLOv8-Object-Tracking-and-Counting-with-OpenCV|yolov8-object-tracking-and-counting-with-opencv/|YOLOv8 Object Tracking and Counting with OpenCV
V152|video|Real_Time_Deep_SORT_using_Torchvision_Detectors|real-time-deep-sort-with-torchvision-detectors/|Real Time Deep SORT with Torchvision Detectors
V153|video|Build-a-Video-to-Slides-Converter-Application-using-the-Power-of-Background-Estimation-and-Frame-Differencing-in-OpenCV|video-to-slides-converter-using-background-subtraction/|Build a Video to Slides Converter Application using the Power of Background Estimation and Frame Differencing in OpenCV
V154|video|Object-Tracking-and-Reidentification-with-FairMOT|object-tracking-and-reidentification-with-fairmot/|Object Tracking and Reidentification with FairMOT
V155|video|Understanding-Multiple-Object-Tracking-using-DeepSORT|understanding-multiple-object-tracking-using-deepsort/|Understanding Multiple Object Tracking using DeepSORT
V156|video|Human-Action-Recognition-Using-Detectron2-And-Lstm|human-action-recognition-using-detectron2-and-lstm/|Human Action Recognition using Detectron2 and LSTM
V157|video|video-classification-and-human-activity-recognition|introduction-to-video-classification-and-human-activity-recognition/|Video Classification and Human Activity Recognition
V158|video|Optical-Flow-Estimation-using-Deep-Learning-RAFT|optical-flow-using-deep-learning-raft/|RAFT: Optical Flow estimation using Deep Learning
V159|video|VideoBackgroundEstimation|simple-background-estimation-in-videos-using-opencv-c-python/|Simple Background Estimation in Videos Using OpenCV
V160|video|MultiObjectTracker|multitracker-multiple-object-tracking-using-opencv-c-python/|MultiTracker : Multiple Object Tracking using OpenCV (C++/Python)
V161|video|GOTURN|goturn-deep-learning-based-object-tracking/|GOTURN: Deep Learning based Object Tracking
V162|video|Object-Tracking-OpenCV5||OpenCV 5 Object Trackers: A Complete Guide (C++/Python)
V163|classic|Robust-Image-Alignment|robust-image-alignment/|Robust Image Alignment with ALIKED, LightGlue, and MAGSAC++
V164|classic|Histogram-of-Oriented-Gradients|histogram-of-oriented-gradients/|Histogram of Oriented Gradients Explained Using OpenCV
V165|classic|Edge-Detection-OpenCV|edge-detection-using-opencv/|Edge Detection Using OpenCV
V166|classic|Read-Write-Display-Image-OpenCV|read-display-and-write-an-image-using-opencv/|Read, Display and Write an Image Using OpenCV
V167|classic|Image-Cropping-OpenCV|cropping-an-image-using-opencv/|Cropping an Image Using OpenCV
V168|classic|Image-Resizing-OpenCV|image-resizing-with-opencv/|Image Resizing with OpenCV
V169|classic|Holes|filling-holes-in-an-image-using-opencv-python-c/|Filling Holes in an Image Using OpenCV (Python/C++)
V170|classic|barcode-QRcodeScanner|barcode-and-qr-code-scanner-using-zbar-and-opencv/|Barcode and QR Code Scanner Using OpenCV
V171|classic|OCR|deep-learning-based-text-recognition-ocr-using-tesseract-and-opencv/|OCR Text Recognition Using Tesseract and OpenCV
V172|classic|ColorSpaces|color-spaces-in-opencv-cpp-python/|Color Spaces in OpenCV (C++ and Python)
V173|classic|Hough-Transform|hough-transform-with-opencv-c-python/|Hough Transform with OpenCV (C++ and Python)
V174|classic|otsu-method|otsu-thresholding-with-opencv/|Otsu's Thresholding with OpenCV
V175|classic|BlobDetector|blob-detection-using-opencv-python-c/|Blob Detection Using OpenCV (Python, C++)
V176|classic|ConvexHull|convex-hull-using-opencv-in-python-and-c/|Convex Hull Using OpenCV in Python and C++
V177|classic|HuMoments|shape-matching-using-hu-moments-c-python/|Hu Moments for Shape Matching with OpenCV (Python and C++)
V178|classic|ImageMetrics|image-quality-assessment-brisque/|BRISQUE Image Quality Assessment with OpenCV
V179|classic|Super-Resolution-in-OpenCV|super-resolution-in-opencv/|Super Resolution in OpenCV
V180|classic|AugmentedRealityWithArucoMarkers|augmented-reality-using-aruco-markers-in-opencv-c-python/|Augmented Reality Using ArUco Markers in OpenCV
V181|classic|ImageAlignment|image-alignment-ecc-in-opencv-c-python/|Image Alignment with ECC in OpenCV: C++ and Python
V182|classic|QRCode-OpenCV|opencv-qr-code-scanner-c-and-python/|OpenCV QR Code Scanner in C++ and Python
V183|classic|SnakeGame|snake-game-with-opencv-python/|Snake Game with OpenCV and Python
V184|classic|Delaunay|delaunay-triangulation-and-voronoi-diagram-using-opencv-c-python/|Delaunay Triangulation and Voronoi Diagram using OpenCV ( C++ / Python)
V185|classic|Contour-Detection-using-OpenCV|contour-detection-using-opencv-python-c/|Contour Detection using OpenCV (Python/C++)
V186|classic|ImageAlignment-FeatureBased|image-alignment-feature-based-using-opencv-c-python/|Feature Based Image Alignment using OpenCV (C++/Python)
V187|classic|CenterofBlob|find-center-of-blob-centroid-using-opencv-cpp-python/|Find the Center of a Blob (Centroid) using OpenCV (C++/Python)
V188|classic|Install-OpenCV-5-on-Linux|install-opencv-5-linux/|Install OpenCV 5 on Linux
V189|classic|Handwritten_Text_Recognition_using_OCR|handwritten-text-recognition-using-ocr/|Handwritten Text Recognition using OCR
V190|classic|Moving-Object-Detection-with-OpenCV|moving-object-detection-with-opencv/|Moving Object Detection with OpenCV
V191|classic|Fine-Tuning-TrOCR|fine-tuning-trocr-training-trocr-to-recognize-curved-text/|Fine Tuning TrOCR - Training TrOCR to Recognize Curved Text
V192|classic|TrOCR-Getting-Started-with-Transformer-Based-OCR|trocr-getting-started-with-transformer-based-ocr/|TrOCR - Getting Started with Transformer Based OCR
V193|classic|Building-An-Automated-Image-Annotation-Tool-PyOpenAnnotate|building-automated-image-annotation-tool-pyopenannotate/|Building An Automated Image Annotation Tool: PyOpenAnnotate
V194|classic|Roadmap-To-an-Automated-Image-Annotation-Tool-Using-Python|automated-image-annotation-tool-using-opencv-python/|Roadmap To an Automated Image Annotation Tool Using Python
V195|classic|What-is-EXIF-Data-in-Images|what-is-exif-data-in-images/|What is EXIF Data in Images?
V196|classic|Automatic-Document-Scanner|automatic-document-scanner-using-opencv/|Automatic Document Scanner using OpenCV
V197|classic|Optical-Character-Recognition-using-PaddleOCR|optical-character-recognition-using-paddleocr/|Optical Character Recognition using PaddleOCR
V198|classic|Chrome-Dino-Bot-using-OpenCV-feature-matching|how-to-build-chrome-dino-game-bot-using-opencv-feature-matching/|How to build Chrome Dino game bot using OpenCV Feature Matching
V199|classic|WeChat-QRCode-Scanner-OpenCV|wechat-qr-code-scanner-in-opencv|WeChat QR Code Scanner in OpenCV
V200|classic|Improving-Illumination-in-Night-Time-Images|improving-illumination-in-night-time-images/|Improving Illumination in Night Time Images
V201|classic|Install-OpenCV-Windows-exe|install-opencv-on-windows/|Install OpenCV on Windows – C++ / Python
V202|classic|Photoshop-Filters-in-OpenCV|photoshop-filters-in-opencv/|Photoshop Filters in OpenCV
V203|classic|Tetris|tetris-with-opencv-python|Tetris Game using OpenCV Python
V204|classic|Efficient-image-loading|efficient-image-loading/|Efficient image loading
V205|classic|Creating-a-Virtual-Pen-and-Eraser|creating-a-virtual-pen-and-eraser-with-opencv/|Creating a Virtual Pen & Eraser
V206|classic|FunnyMirrors|Funny-Mirrors-Using-OpenCV/|Funny Mirrors Using OpenCV
V207|classic|Hangman|hangman-creating-games-in-opencv/|Hangman: Creating games in OpenCV
V208|classic|Image-Inpainting|image-inpainting-with-opencv-c-python/|Image Inpainting with OpenCV (C++/Python)
V209|classic|TextDetectionEAST|deep-learning-based-text-detection-using-opencv-c-python/|Deep Learning based Text Detection Using OpenCV (C++/Python)
V210|classic|heatmap|heatmap-for-logo-detection-using-opencv-python/|Heatmap for Logo Detection using OpenCV (Python)
V211|classic|pymodule|how-to-convert-your-opencv-c-code-into-a-python-module/|How to convert your OpenCV C++ code into a Python module
V212|classic|ExposureFusion|exposure-fusion-using-opencv-cpp-python/|Exposure Fusion using OpenCV (C++/Python)
V213|classic|hdr|high-dynamic-range-hdr-imaging-using-opencv-cpp-python|High Dynamic Range (HDR) Imaging using OpenCV (C++/Python)
V214|classic|SelectiveSearch|selective-search-for-object-detection-cpp-python/|Selective Search for Object Detection (C++ / Python)
V215|classic|forEach|parallel-pixel-access-in-opencv-using-foreach/|Parallel Pixel Access in OpenCV using forEach
V216|classic|UI-cvui|cvui-gui-lib-built-on-top-of-opencv-drawing-primitives/|cvui: A GUI lib built on top of OpenCV drawing primitives
V217|classic|AlphaBlending|alpha-blending-using-opencv-cpp-python/|Alpha Blending using OpenCV (C++ / Python)
V218|classic|ninjaEyeDetector|minified-opencv-haar-and-lbp-cascades/|Minified OpenCV Haar and LBP Cascades
V219|classic|qt-test|configuring-qt-for-opencv-on-osx/|Configuring Qt for OpenCV on OSX
V220|classic|WarpTriangle|warp-one-triangle-to-another-using-opencv-c-python/|Warp one triangle to another using OpenCV ( C++ / Python )
V221|classic|Colormap|applycolormap-for-pseudocoloring-in-opencv-c-python/|applyColorMap for pseudocoloring in OpenCV ( C++ / Python )
V222|classic|imread|read-an-image-in-opencv-python-cpp/|Read an Image in OpenCV ( Python, C++ )
V223|classic|NonPhotorealisticRendering|non-photorealistic-rendering-using-opencv-python-c/|Non-Photorealistic Rendering using OpenCV ( Python, C++ )
V224|classic|SeamlessCloning|seamless-cloning-using-opencv-python-cpp/|Seamless Cloning using OpenCV ( Python , C++ )
V225|classic|Threshold|opencv-threshold-python-cpp/|OpenCV Threshold ( Python , C++ )
V226|training|Distributed-Training-PyTorch|distributed-parallel-training-pytorch-multi-gpu-setup/|Distributed Parallel Training: PyTorch
V227|training|SimSiam-Streamlining-SSL-with-Stop-Gradient-Mechanism|simsiam/|SimSiam: Streamlining SSL with Stop-Gradient Mechanism
V228|training|Image-Captioning-using-ResNet-and-LSTM|image-captioning/|Image Captioning using ResNet and LSTM
V229|training|Contrastive-Learning-SimCLR-and-BYOL|contrastive-learning-simclr-and-byol-with-code-example/|Contrastive Learning SimCLR and BYOL(With Code Example)
V230|training|Building MobileViT from Scratch in Keras 3|mobilevit-keras-3/|Building MobileViT Image Classification Model from Scratch In Keras 3
V231|training|Introduction-to-Ultralytics-Explorer-API|ultralytics-explorer-api/|Introduction to Ultralytics Explorer API
V232|training|GradCAM-Enhancing-Neural-Network-Interpretability|intro-to-gradcam/|GradCAM: Enhancing Neural Network Interpretability in the Realm of Explainable AI
V233|training|Medical_Multi-label_Classification_with_PyTorch_&_Lightning|medical-multi-label/|Medical Multi-label Classification with PyTorch & Lightning
V234|training|Vision_Transformer_PyTorch|the-future-of-image-recognition-is-here-pytorch-vision-transformer/|The Future of Image Recognition is Here: PyTorch Vision Transformer
V235|training|t-SNE-with-Tensorboard|t-sne-t-distributed-stochastic-neighbor-embedding-explained/|t-SNE: T-Distributed Stochastic Neighbor Embedding Explained
V236|training|MRnet-MultiTask-Approach|mrnet-multitask-approach/|MRNet – The Multi-Task Approach
V237|training|MRNet-Single-Model|stanford-mrnet-challenge-classifying-knee-mris/|Stanford MRNet Challenge: Classifying Knee MRIs
V238|training|PyTorch-Vision-Experiment-Logging|experiment-logging-with-tensorboard-and-wandb|Experiment Logging with TensorBoard and wandb
V239|training|Bag-Of-Tricks-For-Image-Classification|bag-of-tricks-for-image-classification-lets-check-if-it-is-working-or-not/|Bag Of Tricks For Image Classification - Let's check if it is working or not
V240|training|TensorBoard-With-Pytorch-Lightning|tensorboard-with-pytorch-lightning|Tensorboard with PyTorch Lightning
V241|training|Playing-rock-paper-scissors-with-AI|playing-rock-paper-scissors-with-ai/|Playing Rock, Paper, Scissors with AI
V242|training|TensorFlow-Receptive-Field-With-Backprop|cnn-receptive-field-computation-using-backprop-with-tensorflow/|CNN Receptive Field Computation Using Backprop with TensorFlow
V243|training|TensorFlow-Fully-Convolutional-Image-Classification|cnn-fully-convolutional-image-classification-with-tensorflow|CNN Fully Convolutional Image Classification with TensorFlow
V244|training|Graph-Convolutional-Networks-Model-Relations-In-Data|graph-convolutional-networks-model-relations-in-data/|Graph Convolutional Networks: Model Relations In Data
V245|training|Federated-Learning-Intro|federated-learning-using-pytorch-and-pysyft/|Getting Started with Federated Learning with PyTorch and PySyft
V246|training|Pytorch-Lightning|getting-started-with-pytorch-lightning/|Getting Started with PyTorch Lightning
V247|training|PyTorch-Multi-Label-Image-Classification-Image-Tagging|multi-label-image-classification-with-pytorch-image-tagging/|Multi-Label Image Classification with PyTorch: Image Tagging
V248|training|TSNE|t-sne-for-feature-visualization/|t-SNE for ResNet feature visualization
V249|training|PyTorch-Multi-Label-Image-Classification|multi-label-image-classification-with-pytorch/|Multi-Label Image Classification with Pytorch
V250|training|PyTorch-Receptive-Field-With-Backprop|cnn-receptive-field-computation-using-backprop/|CNN Receptive Field Computation Using Backprop
V251|training|PyTorch-Fully-Convolutional-Image-Classification|fully-convolutional-image-classification-on-arbitrary-sized-image/|Fully Convolutional Image Classification on Arbitrary Sized Image
V252|training|EfficientNet|efficientnet-theory-code|EfficientNet: Theory + Code
V253|training|Image-classification-pre-trained-models/Image_Classification_using_pre_trained_models.ipynb|image-classification-using-pre-trained-models-using-pytorch/|PyTorch for Beginners: Comparison of pre-trained models for Image Classification
V254|training|PyTorch-for-Beginners/PyTorch_for_Beginners.ipynb|pytorch-for-beginners-basics/|PyTorch for Beginners: Basics
V255|training|Image-Classification-in-PyTorch|image-classification-using-transfer-learning-in-pytorch/|Image Classification Using Transfer Learning in PyTorch
V256|training|SVM-using-Python|svm-using-scikit-learn-in-python/|SVM using scikit-learn
V257|training|SVM-using-Python|support-vector-machines-svm/|Support Vector Machines (SVM)
V258|training|BatchNormalization|batch-normalization-in-deep-networks/|Batch Normalization in Deep Networks
V259|training|CharClassification|deep-learning-character-classification-using-synthetic-dataset/|Deep Learning based Character Classification using Synthetic Dataset
V260|training|Keras-Fine-Tuning|keras-tutorial-fine-tuning-using-pre-trained-models/|Keras Tutorial : Fine-tuning using pre-trained models
V261|training|Keras-Transfer-Learning|keras-tutorial-transfer-learning-using-pre-trained-models/|Keras Tutorial : Transfer Learning using pre-trained models
V262|training|Keras-ImageNet-Models|keras-tutorial-using-pre-trained-imagenet-models/|Keras Tutorial : Using pre-trained Imagenet models
V263|training|Keras-MLP-MNIST-Classification|image-classification-using-feedforward-neural-network-in-keras/|Image Classification using Feedforward Neural Network in Keras
V264|training|Keras-Linear-Regression|deep-learning-using-keras-the-basics|Deep learning using Keras – The Basics
V265|training|digits-classification|handwritten-digits-classification-an-opencv-c-python-tutorial/|Handwritten Digits Classification : An OpenCV ( C++ / Python ) Tutorial
V266|training|Keras-Fine-Tuning-Pre-Trained-Models||Fine-Tuning Pre-Trained Models in TensorFlow and Keras
V267|training|Keras-Implement-Simple-CNN||Implementing a Simple CNN in TensorFlow and Keras
V268|training|Keras-Pre-Trained-ImageNet-Models||Image Classification using Pre-Trained ImageNet Models in TensorFlow & Keras
V269|training|Pytorch-Net-Surgery||PyTorch Net Surgery
V270|training|Understanding-CNNs||Understanding Convolutional Neural Networks (CNNs)
V271|deploy|OpenCV-5-1-DNN-CUDA|opencv-5-1-dnn-cuda/|OpenCV 5.1 DNN on the GPU: When Does CUDA Actually Help?
V272|deploy|Deploying-ML-Models-on-Arduino-From-Blink-to-Think|deploying-ml-on-arduino/|Deploying ML Models on Arduino: From Blink to Think
V273|deploy|Integrating-Gradio-with-OpenCV-DNN|integrating-gradio-with-opencv-dnn/|Integrating Gradio with OpenCV DNN
V274|deploy|Deploying-a-Deep-Learning-Model-using-Hugging-Face-Spaces-and-Gradio|deploy-deep-learning-model-huggingface-spaces/|Deploying a Deep Learning Model using Hugging Face Spaces and Gradio
V275|deploy|gpu_arch_and_CUDA|demystifying-gpu-architectures-for-deep-learning-part-2/|Demystifying GPU architectures for deep learning: Part 2
V276|deploy|gpu_arch_and_CUDA|demystifying-gpu-architectures-for-deep-learning/|Demystifying GPU Architectures For Deep Learning
V277|deploy|A-Deep-Dive-into-Tensorflow-Model-Optimization|deep-dive-into-tensorflow-model-optimization-toolkit/|A Deep Dive into Tensorflow Model Optimization
V278|deploy|Tensorflow-Lite-Model-Maker-Create-Models-for-On-Device-ML|tensorflow-lite-model-maker-create-models-for-on-device-machine-learning/|TensorFlow Lite Model Maker: Create Models for On-Device Machine Learning
V279|deploy|TensorFlow-Lite-Model-Optimization-for-On-Device-MachineLearning|tensorflow-lite-model-optimization-for-on-device-machine-learning|TensorFlow Lite: Model Optimization for On Device Machine Learning
V280|deploy|industrial_cv_TensorRT_cpp|autosar-c-compliant-deep-learning-inference-with-tensorrt/|AUTOSAR C++ compliant deep learning inference with TensorRT
V281|deploy|industrial_cv_TensorRT_python|building-industrial-embedded-deep-learning-inference-pipelines-with-tensorrt/|Building Industrial embedded deep learning inference pipelines with TensorRT
V282|deploy|Introduction-to-OpenVino-Deep-Learning-Workbench|introduction-to-openvino-deep-learning-workbench/|Introduction to OpenVino Deep Learning Workbench
V283|deploy|Running-OpenVino-Models-on-Intel-Integrated-GPU|running-openvino-models-on-intel-integrated-gpu/|Running OpenVino Models on Intel Integrated GPU
V284|deploy|Post-Training-Quantization-with-OpenVino-Toolkit|post-training-quantization-with-openvino-toolkit/|Post Training Quantization with OpenVino Toolkit
V285|deploy|Deep-Learning-with-OpenCV-DNN-Module|deep-learning-with-opencvs-dnn-module-a-definitive-guide/|Deep Learning with OpenCV DNN Module: A Definitive Guide
V286|deploy|OpenCV-dnn-gpu-support-Windows|how-to-use-opencv-dnn-module-with-nvidia-gpu-on-windows|How to use OpenCV DNN Module with Nvidia GPU on Windows
V287|deploy|OpenCV-dnn-gpu-support-Linux|opencv-dnn-with-gpu-support/|How to use OpenCV DNN Module with NVIDIA GPUs
V288|deploy|DNN-OpenCV-Classification-Android|image-classification-with-opencv-for-android/|Image Classification with OpenCV for Android
V289|deploy|DNN-OpenCV-Classification-with-Java|image-classification-with-opencv-java|Image Classification with OpenCV Java
V290|deploy|PyTorch-to-TensorFlow-Model-Conversion|pytorch-to-tensorflow-model-conversion/|PyTorch to Tensorflow Model Conversion
V291|deploy|Getting-Started-OpenCV-CUDA-Module|getting-started-opencv-cuda-module/|Getting Started with OpenCV CUDA Module
V292|deploy|PyTorch-ONNX-TensorRT-CPP|how-to-run-inference-using-tensorrt-c-api/|How To Run Inference Using TensorRT C++ API
V293|deploy|PyTorch-to-CoreML-model-conversion|pytorch-to-coreml-model-conversion/|PyTorch to CoreML model conversion
V294|deploy|PyTorch-ONNX-TensorRT|how-to-convert-a-model-from-pytorch-to-tensorrt-and-speed-up-inference/|How to convert a model from PyTorch to TensorRT and speed up inference
V295|deploy|Inference-for-PyTorch-Models/ONNX-Caffe2|pytorch-model-inference-using-onnx-and-caffe2/|PyTorch Model Inference using ONNX and Caffe2
V296|deploy|OpenVINO-OpenCV|using-openvino-with-opencv/|Using OpenVINO with OpenCV
V297|vlm|Ultralytics-VLM1-Christmas-Detection|ultralytics-vlm1-4b-christmas-object-detection/|Ultralytics VLM1 4B: Six Christmas Object Detection Tests
V298|vlm|Ultralytics-VLM-vs-YOLOE-Indian-Roads|ultralytics-vlm-vs-yoloe-indian-roads/|Ultralytics VLM vs YOLOE: Zero-Shot Detection Tested on Indian Roads
V299|vlm|Qwen3-vl-27b-computer-vision-demos||How to Master Qwen3.8-27B for Real Computer Vision Tasks
V300|vlm|MiniCPM-o-4.5-Real-Time-Video-Understanding|minicpm-o-4-5-a-9b-model-that-can-see-hear-and-speak-at-the-same-time/|MiniCPM-o 4.5: A 9B Model That Can See, Hear, and Speak at the Same Time
V301|vlm|Moondream-Cloud-API|moondream-cloud-api-one-image-five-grounded-vision-skills/|How to Unlock 5 Vision Skills with the Moondream Cloud API
V302|vlm|Qwen3-VL-Embedding-Reranker|how-to-master-qwen3-vl-embedding-and-reranker-for-multimodal-search/|How to Master Qwen3-VL Embedding and Reranker for Multimodal Search
V303|vlm|YOLOE-Real-Time-Seeing-Anything|yoloe-tutorial-real-time-open-vocabulary-detection/|How to Master YOLOE: Real-Time Open-Vocabulary Detection Made Easy
V304|vlm|What-Makes-DeepSeek-OCR-So-Powerful|what-makes-deepseek-ocr-so-powerful/|What Makes DeepSeek OCR So Powerful
V305|vlm|Local-VLM-Agents-in-Action-GUI-Automation-with-Moondream3-and-Gemini|build-ai-agents-using-vlm/|AI Agent in Action: Automating Desktop Tasks with VLMs
V306|vlm|VLM_Evaluation_Metrics|vlm-evaluation-metrics/|Top VLM Evaluation Metrics for Optimal Performance Analysis
V307|vlm|Getting-Started-with-VLM-on-Jetson-Nano|vlm-on-jetson-nano/|Getting Started with VLM on Jetson Nano
V308|vlm|VLM-on-Edge-Worth-the-Hype-or-Just-a-Novelty|vlm-on-edge-devices/|VLM on Edge: Worth the Hype or Just a Novelty?
V309|vlm|AnomalyCLIP_Harnessing_CLIP_for_Weakly_Supervised_Video_Anomaly_Recognition|anomalyclip-video-anomaly-recognition/|AnomalyCLIP : Harnessing CLIP for Weakly-Supervised Video Anomaly Recognition
V310|vlm|AI_for_Video_Understanding_From_Content_Moderation_to_Summarization|ai-for-video-understanding/|AI for Video Understanding From Content Moderation to Summarization
V311|vlm|Video-RAG_Training_Free_Retrieval_for_Long_Video_LVLMs|video-rag-for-long-videos/|Video-RAG: Training-Free Retrieval for Long-Video LVLMs
V312|vlm|object-detection-with-vlms|object-detection-with-vlms-ft-qwen2-5-vl/|Object Detection and Spatial Understanding with VLMs ft. Qwen2.5-VL
V313|vlm|finetuning-gemma3n|finetuning-gemma-3n-medical-vqa/|FineTuning Gemma 3n for Medical VQA on ROCOv2
V314|vlm|Fine-Tuning-AnomalyCLIP|fine-tuning-anomalyclip-medical-anomaly-clip/|Fine-Tuning AnomalyCLIP: Class-Agnostic Zero-Shot Anomaly Detection
V315|vlm|medgemma|medgemma-explained/|MedGemma: Google’s Medico VLM for Clinical QA, Imaging, and More
V316|vlm|Cosmos-Reason1-Video-Understanding|cosmos-reason-vlm-video-vqa/|NVIDIA Cosmos Reason1: Video Understanding
V317|vlm|LLaVA|llava-training-a-visual-assistant/|LLaVA
V318|vlm|Fine-Tuning-Grounding-DINO-Open-Vocabulary-Object-Detection|fine-tuning-grounding-dino/|Fine-Tuning Grounding DINO: Open-Vocabulary Object Detection
V319|vlm|Unsloth_A_Guide_From_Basics_to_Fine_Tuning_Vision_Models|unsloth-guide-efficient-llm-fine-tuning/|Unsloth: A Guide from Basics to Fine-Tuning Vision Models
V320|vlm|DINOv2_by_Meta_A_Self-Supervised_foundational_vision_model|dinov2-self-supervised-vision-transformer/|DINOv2 by Meta A Self Supervised foundational vision model
V321|vlm|Fine-Tuning-Gemma-3-VLM-using-QLoRA-for-LaTeX-OCR-Dataset|fine-tuning-gemma-3/|Fine-Tuning Gemma 3 VLM using QLoRA for LaTeX-OCR Dataset
V322|vlm|Molmo-VLM-SAM2|molmo-vlm|Molmo VLM: Paper Explanation and Demo
V323|vlm|Multimodal-RAG-with-ColPali-Gemini|multimodal-rag-with-colpali|Multimodal RAG with ColPali and Gemini
V324|vlm|Training-CLIP-from-Scratch-for-Image-Retrieval|clip-model|Training CLIP from Scratch for Image Retrieval
V325|genai|Colorization|convolutional-neural-network-based-image-colorization-using-opencv/|CNN-Based Image Colorization with OpenCV DNN
V326|genai|FramePack-Video-Diffusion-but-feels-like-Image-Diffusion|framepack-video-diffusion/|FramePack Video Diffusion but feels like Image Diffusion
V327|genai|ComfyUI|introduction-to-comfyui-for-stable-diffusion/|ComfyUI
V328|genai|DDIM-The-Faster-Improved-Version-of-DDPM-for-Efficient-AI-Image-Generation|understanding-ddim/|DDIM: The Faster, Improved Version of DDPM for Efficient AI Image Generation
V329|genai|Video-Generation-A-Diffusion-based-approach|video-generation-models/|Video Generation: A Diffusion based approach
V330|genai|Fine-tuning-Stable-Diffusion-3_5-UI-images|fine-tuning-stable-diffusion-3-5m/|Fine tuning Stable Diffusion 3 5 UI images
V331|genai|Flux-Image-Generation|flux-ai-image-generator/|FLUX Image Generation: Experimenting with the Parameters
V332|genai|Stable-Diffusion-3|stable-diffusion-3/|Stable Diffusion 3 and 3.5: Paper Explanation and Inference
V333|genai|SDXL-inpainting|sdxl-inpainting/|SDXL Inpainting: Fusing Image Inpainting with Stable Diffusion
V334|genai|Dreambooth_using_Diffusers|dreambooth-using-diffusers/|Dreambooth using Diffusers
V335|genai|Introduction_to_Diffusers|hugging-face-diffusers/|Introduction to Hugging Face Diffusers
V336|genai|ControlNet-Achieving-Superior-Image-Generation-Results|controlnet/|ControlNet - Achieving Superior Image Generation Results
V337|genai|InstructPix2Pix-Edit-Images-With-Prompts|instructpix2pix/|InstructPix2Pix - Edit Images With Prompts
V338|genai|Stable-Diffusion-A-New-Paradigm-in-Generative-AI|stable-diffusion-generative-ai/|Stable Diffusion - A New Paradigm in Generative AI
V339|genai|Guide-to-training-DDPMs-from-Scratch|denoising-diffusion-probabilistic-models/|An In-Depth Guide to Denoising Diffusion Probabilistic Models – From Theory to Implementation
V340|genai|Introduction-to-Diffusion-Models-for-Image-Generation|image-generation-using-diffusion-models/|Introduction to Diffusion Models for Image Generation
V341|genai|style-transfer-zoom|real-time-style-transfer-in-a-zoom-meeting/|Real-time style transfer in a zoom meeting
V342|genai|Image-to-Image-Translation-with-GAN|paired-image-to-image-translation-pix2pix/|Pix2Pix:Image-to-Image Translation in PyTorch & TensorFlow
V343|genai|Conditional-GAN-PyTorch-TensorFlow|conditional-gan-cgan-in-pytorch-and-tensorflow/|Conditional GAN (cGAN) in PyTorch and TensorFlow
V344|genai|Deep-Convolutional-GAN|deep-convolutional-gan-in-pytorch-and-tensorflow/|Deep Convolutional GAN in PyTorch and TensorFlow
V345|genai|Intro-to-Generative-Adversarial-Network|introduction-to-generative-adversarial-networks/|Introduction to Generative Adversarial Networks (GANs)
V346|genai|Variational-Autoencoder-TensorFlow|variational-autoencoder-in-tensorflow/|Variational Autoencoder in TensorFlow
V347|genai|Autoencoder-in-TensorFlow|autoencoder-in-tensorflow-2-beginners-guide/|Autoencoder in TensorFlow 2: Beginner’s Guide
V348|genai|DenoisingAutoencoder|understanding-autoencoders-using-tensorflow-python/|Understanding Autoencoders using Tensorflow (Python)
V349|llm|Deployment-on-Edge-LLM-Serving-on-Jetson-using-vLLM|deployment-on-edge-vllm-on-jetson/|Deployment on Edge: LLM Serving on Jetson using vLLM
V350|llm|How_to_Build_a_GitHub_Code_Analyser_Agent_for_Developer_Productivity|how-to-build-a-github-code-analyser-agent/|How to Build a GitHub Code-Analyser Agent for Developer Productivity
V351|llm|Ultimate_Guide_to_Vector_Databases_and_RAG_pipeline|vector-db-and-rag-pipeline-for-document-rag/|Ultimate Guide to Vector Databases and RAG Pipeline
V352|llm|TRM|trm-tiny-ai-models-outsmarting-giants-on-complex-puzzles/|TRM: Tiny Recursive Models
V353|llm|LangGraph_Building_Self_Correcting_RAG_Agent_for_Code_Generation|langgraph-self-correcting-agent-code-generation/|LangGraph: Building Self-Correcting RAG Agent for Code Generation
V354|llm|Sinusoidal_Position_Embeddings|sinusoidal-position-embeddings/|Inside Sinusoidal Position Embeddings: A Sense of Order
V355|llm|Inside_RoPE_Position_Embeddings|rope-position-embeddings/|Inside RoPE: Rotary Magic into Position Embeddings
V356|llm|LangGraph-A-Visual-Automation-and-Summarization-Pipeline|langgraph-building-a-visual-web-browser-agent/|LangGraph A Visual Automation and Summarization Pipeline
V357|llm|qwen3|qwen3/|Getting Started with Qwen3 – The Thinking Expert
V358|llm|Graphrag-Medical-Document-Analysis|graphrag-explained-knowledge-graphs-medical/|GraphRAG: For Medical Document Analysis
V359|llm|Agentic-AI-A-Comprehensive-Introduction|agentic-ai/|Agentic AI: A Comprehensive Introduction
V360|llm|LightRAG-Legal|lightrag/|LightRAG - Legal Document Analysis
V361|llm|Recommendation-System-using-Vector-Search|recommendation-system-using-vector-search|Recommendation System using Vector Search
V362|llm|Fine-Tuning-LLMs-using-PEFT|fine-tuning-llms-using-peft/|Fine-Tuning LLMs using PEFT
V363|llm|Deciphering-LLMs|deciphering-llms/|Deciphering LLMs: From Transformers to Quantization
V364|llm|Text-Summarization-using-T5-Fine-Tuning-and-Building-Gradio-App|text-summarization-using-t5/|Text Summarization using T5: Fine-Tuning and Building Gradio App
V365|llm|Fine-Tuning-T5-Text2Text-Transformer-for-Strack-Overflow-Tag-Generation|fine-tuning-t5/|Fine Tuning T5: Text2Text Transfer Transformer for Building a Stack Overflow Tag Generator
V366|llm|Fine-Tuning-BERT-using-Hugging-Face-Transformers|fine-tuning-bert|Fine-Tuning BERT using Hugging Face Transformers
V367|llm|BERT-Bidirectional-Encoder-Representations-from-Transformers|bert-bidirectional-encoder-representations-from-transformers/|BERT: Bidirectional Encoder Representations from Transformers
V368|llm|Attention_Mechanism_Introduction|attention-mechanism-in-transformer-neural-networks/|Understanding Attention Mechanism in Transformer Neural Networks
V369|llm|Quora-Dataset-Duplicate-Search|duplicate-search-on-quora-dataset/|Duplicate Search on Quora Dataset
V370|llm|Universal-Sentence-Encoder|universal-sentence-encoder|Universal Sentence Encoder
V371|llm|RAG_LangChain||RAG with LLMs
V372|speech|speech-to-speech|speech-to-speech/|Introduction to Speech to Speech: Most Efficient Form of NLP
V373|speech|Fine-Tuning-Whisper-on-Custom-Dataset|fine-tuning-whisper-on-custom-dataset/|Fine Tuning Whisper on Custom Dataset
V374|speech|Automatic-Speech-Recognition-with-Diarization-Speech-to-Text|automatic-speech-recognition/|Automatic Speech Recognition with Diarization : Speech-to-Text
V375|robotics|Monocular SLAM for Robotics implementation in python|monocular-slam-in-python/|Monocular SLAM in Python with OpenCV
V376|robotics|SimLingo-Vision-Language-Action-Model-for-Autonomous-Driving|simlingo-vision-language-action-model-for-autonomous-driving/|SimLingo Vision Language Action Model for Autonomous Driving
V377|robotics|smolvla|smolvla-lerobot-vision-language-action-model/|SmolVLA: Affordable & Efficient VLA Robotics on Consumer GPUs
V378|robotics|Vision-Language-Action-Models|vision-language-action-models-lerobot-policy/|Vision Language Action Models: Robotic Control
V379|robotics|Building_Autonomous_Vehicle_in_Carla_Path_Following_with_PID_Control_ROS2|pid-controller-ros-2-carla/|Building Autonomous Vehicle in Carla: Path Following with PID Control & ROS 2
V380|robotics|LeGO-LOAM-ROS2|lidar-slam-with-ros2|Introduction to LiDAR SLAM: LOAM and LeGO-LOAM Paper and Code Explanation with ROS 2 Implementation
V381|robotics|Introduction-to-ROS2-in-python|robot-operating-system-introduction|Introduction to ROS2 (Robot Operating System 2): Tutorial on ROS2 Working, DDS, ROS1 RMW, Topics, Nodes, Publisher, Subscriber in Python
V382|robotics|ADAS-Stereo-Vision|adas-stereo-vision/|Stereo Vision in ADAS: Pioneering Depth Perception Beyond LiDAR
V383|robotics|3D-LiDAR-Object-Detection|3d-lidar-object-detection/|Integrating ADAS with Keypoint Feature Pyramid Network for 3D LiDAR Object Detection
V384|robotics|3D-LiDAR-Perception|3d-lidar-visualization/|3D LiDAR Visualization using Open3D: A Case Study on 2D KITTI Depth Frames for Autonomous Driving
V385|robotics|Fine-Tuning-SegFormer-For-Lane-Detection|segformer-fine-tuning-for-lane-detection|SegFormer 🤗 : Fine-Tuning for Improved Lane Detection in Autonomous Vehicles
V386|robotics|Drone-Programming-With-Computer-Vision-A-Beginners-Guide|drone-programming-with-computer-vision/|Drone Programming With Computer Vision A Beginners Guide
V387|other|cvpr-2024-research-papers-part2|cvpr-2024-research-papers|CVPR 2024 Research Papers - Part- 2
V388|other|CVPR-2024|cvpr2024/|CVPR 2024: An Overview and Key Papers
V389|other|XeusCling|xeus-cling-run-c-code-in-jupyter-notebook/|Xeus-Cling: Run C++ code in Jupyter Notebook
V390|other|downloadOpenImages|fast-image-downloader-for-open-images-v4/|Fast Image Downloader for Open Images V4 (Python)
`
    .trim()
    .split("\n")
    .map((line) => {
      const [id, group, folder, post, name] = line.split("|");
      const links = [{ kind: "code", url: code + encodeURIComponent(folder) }];
      if (post) links.push({ kind: "post", url: blog + post });
      return { id, group, name, note: "", meta: "", tags: [], links };
    });

  return {
    id: "learnopencv",
    order: 5,
    name: "LearnOpenCV",
    short: "LearnOpenCV",
    icon: "camera",
    revision: "ec03f16",
    updated: "2026-12-10",
    repo,
    groups,
    items,
  };
})());
