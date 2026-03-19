# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import re

# app = Flask(__name__)
# CORS(app)

# # --- Soft Computing / Fuzzy Rules Engine ---

# def calculate_filler_word_score(text):
#     """
#     Analyzes text for common filler words.
#     Returns a score from 0-100 (100 being no filler words).
#     """
#     if not text: return 100
    
#     filler_words = r'\b(um|uh|like|you know|so|basically|literally|actually|right|i mean)\b'
#     matches = re.findall(filler_words, text.lower())
#     filler_count = len(matches)
#     word_count = len(text.split())
    
#     if word_count == 0: return 100
    
#     # Fuzzy heuristic: more than 5% filler words starts degrading the score quickly
#     ratio = filler_count / word_count
    
#     if ratio == 0: return 100
#     elif ratio < 0.02: return 90
#     elif ratio < 0.05: return 75
#     elif ratio < 0.10: return 50
#     else: return max(0, int(100 - (ratio * 1000))) # Harsh penalty for excessive fillers


# def evaluate_grammar_heuristics(text):
#     """
#     Basic heuristic evaluation of grammatical structure.
#     Returns a score from 0-100.
#     """
#     if not text or len(text.strip()) < 10: return 50
    
#     sentences = re.split(r'[.!?]+', text)
#     sentences = [s.strip() for s in sentences if s.strip()]
    
#     score = 100
    
#     # Penalty for consistently run-on sentences (or lack of punctuation from speech-to-text)
#     average_words_per_sentence = len(text.split()) / max(1, len(sentences))
#     if average_words_per_sentence > 30:
#         score -= 15
        
#     # Penalty for repeated words (stuttering)
#     stutter_pattern = r'\b(\w+)\s+\1\b'
#     stutters = re.findall(stutter_pattern, text.lower())
#     score -= (len(stutters) * 5)
    
#     return max(0, min(100, score))


# def calculate_fluency(text, duration_seconds):
#     """
#     Calculates Words Per Minute (WPM) to gauge fluency.
#     Returns a score from 0-100.
#     """
#     if not text or duration_seconds <= 0: return 0
#     words = len(text.split())
#     wpm = (words / duration_seconds) * 60
    
#     # Conversational standard is ~120-150 WPM
#     if 110 <= wpm <= 160: return 100
#     elif 90 <= wpm < 110 or 160 < wpm <= 180: return 85
#     elif 70 <= wpm < 90 or 180 < wpm <= 200: return 60
#     else: return max(0, 40) # Too slow or too fast


# @app.route('/api/analyze', methods=['POST'])
# def analyze_interview():
#     try:
#         data = request.json
#         if not data:
#             return jsonify({'error': 'No data provided'}), 400

#         # Extract data
#         text = data.get('transcript', '')
#         duration = data.get('duration_seconds', 0)
#         visual_score = data.get('visual_score', 0) # Real-time eye contact / posture from JS
#         eye_contact_breaks = data.get('eye_contact_breaks', 0)
        
#         # Apply strict penalty for continuous eye contact breaks (>3 seconds)
#         if eye_contact_breaks > 0:
#             visual_score = max(0, visual_score - (eye_contact_breaks * 15))
        
#         # Clean up text to check for actual human content
#         cleaned_text = re.sub(r'(?i)\bSkipped\b', '', text).strip()
        
#         # If they skipped everything or stayed completely silent
#         if len(cleaned_text) < 5 or duration <= 0:
#             return jsonify({
#                 'status': 'success',
#                 'scores': {
#                     'final_score': 0,
#                     'breakdown': {
#                         'Visual (Eye Contact & Posture)': round(visual_score),
#                         'Audio Fluency': 0,
#                         'Professional Vocabulary (No Fillers)': 0,
#                         'Grammar & Coherence': 0
#                     }
#                 },
#                 'insights': ["You skipped the questions or did not provide a recorded answer. Try fully answering them next time!"]
#             })

#         # --- Perform Soft Computing Analysis ---
        
#         filler_score = calculate_filler_word_score(text)
#         grammar_score = evaluate_grammar_heuristics(text)
#         fluency_score = calculate_fluency(text, duration)
        
#         # Audio Component Score (Weighted Average)
#         # We value fluency and lack of fillers highly for audible presentation skills
#         audio_score = (filler_score * 0.4) + (grammar_score * 0.3) + (fluency_score * 0.3)
        
#         # --- Final Comprehensive Score Model ---
#         # Weighting: 40% Visual (Eye Contact/Posture), 45% Audio (Fluency/Grammar/Fillers), 15% Content Quantity
#         content_quantity_score = min(100, len(text.split()) * 2) # Rough proxy for detailed answers
        
#         final_score = (visual_score * 0.4) + (audio_score * 0.45) + (content_quantity_score * 0.15)

#         # Generate specific feedback messages based on fuzzy sets
#         insights = []
#         if eye_contact_breaks > 0:
#             insights.append(f"⚠️ You looked away from the camera for more than 3 continuous seconds {eye_contact_breaks} time(s). This negatively impacted your score.")
#         elif visual_score < 75:
#             insights.append("Maintain better eye contact and sit upright to project confidence.")
            
#         if filler_score < 70:
#             insights.append("Try to reduce filler words like 'um', 'uh', and 'like'.")
#         if grammar_score < 75:
#             insights.append("Work on forming clearer, structured sentences without repeating words.")
#         if fluency_score < 70:
#             insights.append("Your speaking pace is a bit unnatural. Aim for a steady, relaxed conversational speed.")

#         return jsonify({
#             'status': 'success',
#             'scores': {
#                 'final_score': round(final_score),
#                 'breakdown': {
#                     'Visual (Eye Contact & Posture)': round(visual_score),
#                     'Audio Fluency': round(fluency_score),
#                     'Professional Vocabulary (No Fillers)': round(filler_score),
#                     'Grammar & Coherence': round(grammar_score)
#                 }
#             },
#             'insights': insights
#         })

#     except Exception as e:
#         return jsonify({'error': str(e)}), 500


# if __name__ == '__main__':
#     print("Starting Interview Prep AI Backend...")
#     print("API running on http://127.0.0.1:5000/api/analyze")
#     app.run(debug=True, port=5000)

from flask import Flask, request, jsonify
from flask_cors import CORS
import re
import cv2
import numpy as np
import base64

app = Flask(__name__)
CORS(app)

# Initialize OpenCV Haar Cascades
# We will load these lazily in the function to avoid path issues on startup if cv2 data isn't easily found,
# but we can try loading them globally first.
face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

# --- Soft Computing / Fuzzy Rules Engine ---

def calculate_filler_word_score(text):
    """
    Analyzes text for common filler words.
    Returns a score from 0-100 (100 being no filler words).
    """
    if not text: return 100
    
    filler_words = r'\b(um|uh|like|you know|so|basically|literally|actually|right|i mean)\b'
    matches = re.findall(filler_words, text.lower())
    filler_count = len(matches)
    word_count = len(text.split())
    
    if word_count == 0: return 100
    
    # Fuzzy heuristic: more than 5% filler words starts degrading the score quickly
    ratio = filler_count / word_count
    
    if ratio == 0: return 100
    elif ratio < 0.02: return 90
    elif ratio < 0.05: return 75
    elif ratio < 0.10: return 50
    else: return max(0, int(100 - (ratio * 1000))) # Harsh penalty for excessive fillers


def evaluate_grammar_heuristics(text):
    """
    Basic heuristic evaluation of grammatical structure.
    Returns a score from 0-100.
    """
    if not text or len(text.strip()) < 10: return 50
    
    sentences = re.split(r'[.!?]+', text)
    sentences = [s.strip() for s in sentences if s.strip()]
    
    score = 100
    
    # Penalty for consistently run-on sentences (or lack of punctuation from speech-to-text)
    average_words_per_sentence = len(text.split()) / max(1, len(sentences))
    if average_words_per_sentence > 30:
        score -= 15
        
    # Penalty for repeated words (stuttering)
    stutter_pattern = r'\b(\w+)\s+\1\b'
    stutters = re.findall(stutter_pattern, text.lower())
    score -= (len(stutters) * 5)
    
    return max(0, min(100, score))


def calculate_fluency(text, duration_seconds):
    """
    Calculates Words Per Minute (WPM) to gauge fluency.
    Returns a score from 0-100.
    """
    if not text or duration_seconds <= 0: return 0
    words = len(text.split())
    wpm = (words / duration_seconds) * 60
    
    # Conversational standard is ~120-150 WPM
    if 110 <= wpm <= 160: return 100
    elif 90 <= wpm < 110 or 160 < wpm <= 180: return 85
    elif 70 <= wpm < 90 or 180 < wpm <= 200: return 60
    else: return max(0, 40) # Too slow or too fast


def process_frame_for_eye_contact(frame_data):
    """
    Decodes base64 image frame and uses OpenCV Haar Cascades to check eye contact.
    Returns: bool (is_looking_at_camera), float (head_tilt_score)
    """
    try:
        # Decode base64 image
        encoded_data = frame_data.split(',')[1]
        nparr = np.frombuffer(base64.b64decode(encoded_data), np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        # Convert to grayscale for Haar Cascades
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Detect faces
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(100, 100))

        if len(faces) == 0:
            return False, 50 # Face not detected
            
        # Take the largest face
        faces = sorted(faces, key=lambda x: x[2]*x[3], reverse=True)
        x, y, w, h = faces[0]
        
        # Region of interest (ROI) for eyes is typically the upper half of the face
        roi_gray = gray[y:y+int(h/2), x:x+w]
        
        # Detect eyes within the face ROI
        eyes = eye_cascade.detectMultiScale(roi_gray, scaleFactor=1.1, minNeighbors=10, minSize=(20, 20))
        
        # Pure Haar Cascades don't give us iris tracking out of the box easily,
        # so our heuristic for "eye contact" using just cascades is:
        # 1. We found a face.
        # 2. We found at least 2 eyes in the face (meaning they aren't looking far away/sideways closing an eye).
        # 3. The face is generally centered.
        
        img_w = img.shape[1]
        face_center_x = x + (w / 2)
        
        # Determine if looking at camera (face deviation from center)
        deviation = abs(face_center_x - (img_w / 2))
        is_centered = deviation < (img_w * 0.25) 
        
        # If they look too far away, eyes cascade won't find 2 eyes.
        has_eyes = len(eyes) >= 2
        
        is_looking = is_centered and has_eyes
        posture_score = 80 if is_centered else 50
        
        return is_looking, posture_score
        
    except Exception as e:
        print(f"Error processing frame: {e}")
        return False, 50

@app.route('/api/process_frame', methods=['POST'])
def process_frame():
    """
    Endpoint strictly for analyzing video frames from the frontend.
    """
    data = request.json
    if not data or 'image' not in data:
        return jsonify({'error': 'No image data provided'}), 400
        
    is_looking, posture_score = process_frame_for_eye_contact(data['image'])
    
    return jsonify({
        'status': 'success',
        'is_looking': is_looking,
        'posture_score': posture_score
    })


def calculate_fuzzy_visual_score(raw_visual_score, eye_contact_breaks):
    """
    Fuzzy logic evaluation for the CNN-based visual score and eye tracking metrics.
    Returns a score from 0-100.
    """
    score = raw_visual_score
    
    # Fuzzy heuristic rules for CNN-detected eye contact breaks
    if eye_contact_breaks == 0:
        score = min(100, score + 10) # Bonus for perfect focus
    elif eye_contact_breaks == 1:
        score -= 10
    elif eye_contact_breaks <= 3:
        score -= 25
    else:
        score -= min(50, eye_contact_breaks * 15) # Harsh fuzzy penalty
        
    return max(0, score)


@app.route('/api/analyze', methods=['POST'])
def analyze_interview():
    try:
        data = request.json
        if not data:
            return jsonify({'error': 'No data provided'}), 400

        # Extract data
        text = data.get('transcript', '')
        duration = data.get('duration_seconds', 0)
        visual_score = data.get('visual_score', 0) # Real-time eye contact / posture from JS
        eye_contact_breaks = data.get('eye_contact_breaks', 0)
        
        # Clean up text to check for actual human content
        cleaned_text = re.sub(r'(?i)\bSkipped\b', '', text).strip()
        
        # If they skipped everything or stayed completely silent
        if len(cleaned_text) < 5 or duration <= 0:
            return jsonify({
                'status': 'success',
                'scores': {
                    'final_score': 0,
                    'breakdown': {
                        'Visual (Eye Contact & Posture)': round(visual_score),
                        'Audio Fluency': 0,
                        'Professional Vocabulary (No Fillers)': 0,
                        'Grammar & Coherence': 0
                    }
                },
                'insights': ["You skipped the questions or did not provide a recorded answer. Try fully answering them next time!"]
            })

        # --- Perform Soft Computing Analysis ---
        
        filler_score = calculate_filler_word_score(text)
        grammar_score = evaluate_grammar_heuristics(text)
        fluency_score = calculate_fluency(text, duration)
        visual_score = calculate_fuzzy_visual_score(visual_score, eye_contact_breaks)
        
        # Audio Component Score (Weighted Average)
        # We value fluency and lack of fillers highly for audible presentation skills
        audio_score = (filler_score * 0.4) + (grammar_score * 0.3) + (fluency_score * 0.3)
        
        # --- Final Comprehensive Score Model ---
        # Weighting: 40% Visual (Eye Contact/Posture), 45% Audio (Fluency/Grammar/Fillers), 15% Content Quantity
        content_quantity_score = min(100, len(text.split()) * 2) # Rough proxy for detailed answers
        
        final_score = (visual_score * 0.4) + (audio_score * 0.45) + (content_quantity_score * 0.15)

        # Generate specific feedback messages based on fuzzy sets
        insights = []
        if eye_contact_breaks > 0:
            insights.append(f"⚠️ You looked away from the camera for more than 3 continuous seconds {eye_contact_breaks} time(s). This negatively impacted your score.")
        elif visual_score < 75:
            insights.append("Maintain better eye contact and sit upright to project confidence.")
            
        if filler_score < 70:
            insights.append("Try to reduce filler words like 'um', 'uh', and 'like'.")
        if grammar_score < 75:
            insights.append("Work on forming clearer, structured sentences without repeating words.")
        if fluency_score < 70:
            insights.append("Your speaking pace is a bit unnatural. Aim for a steady, relaxed conversational speed.")

        return jsonify({
            'status': 'success',
            'scores': {
                'final_score': round(final_score),
                'breakdown': {
                    'Visual (Eye Contact & Posture)': round(visual_score),
                    'Audio Fluency': round(fluency_score),
                    'Professional Vocabulary (No Fillers)': round(filler_score),
                    'Grammar & Coherence': round(grammar_score)
                }
            },
            'insights': insights
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    print("Starting Interview Prep AI Backend...")
    print("API running on http://127.0.0.1:5000/api/analyze")
    app.run(debug=True, port=5000)
