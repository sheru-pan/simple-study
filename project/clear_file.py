import os
import shutil

# यह फ़ंक्शन सभी __pycache__ फ़ोल्डर्स को हटा देगा,
# जो कि वर्तमान डायरेक्टरी (start_dir) से शुरू होकर recursively मिलते हैं।
def remove_pycache_folders(start_dir='.'):
    """
    Recursively removes all __pycache__ folders starting from the specified directory.
    """
    
    # os.walk() डायरेक्टरी ट्री (directory tree) के माध्यम से चलता है
    for root, dirs, files in os.walk(start_dir, topdown=False):
        
        # dirs लिस्ट को iterate करें
        for name in dirs:
            if name == '__pycache__':
                # __pycache__ फ़ोल्डर का पूरा पथ (full path)
                folder_path = os.path.join(root, name)
                
                try:
                    # shutil.rmtree() का उपयोग फ़ोल्डर और उसके अंदर की सभी चीजों को
                    # recursively हटाने के लिए किया जाता है।
                    shutil.rmtree(folder_path)
                    print(f"Successfully deleted: {folder_path}")
                except OSError as e:
                    # अगर फ़ोल्डर हटाने में कोई समस्या आती है तो error प्रिंट करें
                    print(f"Error deleting {folder_path}: {e}")

# स्क्रिप्ट को चलाने के लिए
if __name__ == "__main__":
    # '.' का मतलब है वह डायरेक्टरी जहाँ यह स्क्रिप्ट मौजूद है
    # आप इसे किसी और डायरेक्टरी के पथ (path) से बदल सकते हैं
    # उदाहरण: 'C:/MyPythonProject'
    remove_pycache_folders('C:/dev/htdocs/simple_study/simple_study_container/simple_study') 
    print("\n--- Cleanup complete ---")