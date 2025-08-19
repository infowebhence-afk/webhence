import fs from 'fs';
import path from 'path';

// Path to the service pages directory
const pagesDir = '/home/aman/Downloads/webhence website/webhence/src/pages';

// List of service pages to update (from ServiceMegaMenu.jsx)
const servicePages = [
  { file: 'AdCreatives.jsx', docId: 'adCreatives' },
  { file: 'BusinessCards.jsx', docId: 'businessCards' },
  { file: 'CorporateHeadshots.jsx', docId: 'corporateHeadshots' },
  { file: 'DroneShoots.jsx', docId: 'droneShoots' },
  { file: 'DroneShootsRealEstate.jsx', docId: 'droneShootsRealEstate' },
  { file: 'EditingEnhancements.jsx', docId: 'editingEnhancements' },
  { file: 'EditingRetouching.jsx', docId: 'editingRetouching' },
  { file: 'EventPhotography.jsx', docId: 'eventPhotography' },
  { file: 'LogoDesignBranding.jsx', docId: 'logoDesignBranding' },
  { file: 'ProductPhotography.jsx', docId: 'productPhotography' },
  { file: 'PromotionalAdVideos.jsx', docId: 'promotionalAdVideos' },
  { file: 'PromotionalVideography.jsx', docId: 'promotionalVideography' },
  { file: 'RealEstateShoot.jsx', docId: 'realEstateShoot' },
  { file: 'ShortFilmDocumentary.jsx', docId: 'shortFilmDocumentary' },
  { file: 'SocialMediaPostDesigns.jsx', docId: 'socialMediaPostDesigns' },
  { file: 'SocialMediaVideoEdits.jsx', docId: 'socialMediaVideoEdits' },
  { file: 'StudioOutdoorShoots.jsx', docId: 'studioOutdoorShoots' },
  { file: 'YouTubeVideoEditing.jsx', docId: 'youTubeVideoEditing' }
];

// Function to update a service page with Firebase connectivity
const updateServicePage = (filePath, docId, displayName) => {
  try {
    // Read the file
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if the file already has Firebase imports
    if (!content.includes('import { db } from "../firebase"')) {
      // Add Firebase imports
      content = content.replace(
        /import React from "react";/,
        `import React, { useState, useEffect } from "react";\nimport { db } from "../firebase";\nimport { doc, getDoc } from "firebase/firestore";`
      );
    } else if (!content.includes(', useState, useEffect')) {
      // Update React import if needed
      content = content.replace(
        /import React([^;]*) from "react";/,
        `import React, { useState, useEffect }$1 from "react";`
      );
    }
    
    // Check if the component already has useState and useEffect
    const componentName = path.basename(filePath, '.jsx');
    const componentStartRegex = new RegExp(`const ${componentName} = \\(\\) => {\\s*const navigate = useNavigate\\(\\);`);
    
    if (!content.includes('const [content, setContent] = useState({')) {
      // Add useState and useEffect
      content = content.replace(
        componentStartRegex,
        `const ${componentName} = () => {\n  const navigate = useNavigate();\n  const [content, setContent] = useState({\n    paragraph1: "",\n    paragraph2: "",\n    paragraph3: ""\n  });\n  \n  useEffect(() => {\n    const fetchContent = async () => {\n      try {\n        const docRef = doc(db, "servicePages", "${docId}");\n        const docSnap = await getDoc(docRef);\n        \n        if (docSnap.exists()) {\n          setContent(docSnap.data());\n        }\n      } catch (error) {\n        console.error("Error fetching content:", error);\n      }\n    };\n    \n    fetchContent();\n  }, []);`
      );
    }
    
    // Check if the content section is already added
    if (!content.includes('Content Section from Firebase')) {
      // Find the Features section closing and add content section after it
      const featuresEndRegex = /\s*{\/\* Features Section \*\/}[\s\S]*?<\/section>\s*\s*{\/\* Process Section \*\/}/;
      content = content.replace(
        featuresEndRegex,
        (match) => {
          return `${match.replace('{/* Process Section */', `
      
      {/* Content Section from Firebase */}
      {(content.paragraph1 || content.paragraph2 || content.paragraph3) && (
        <section className="max-w-5xl w-full mx-auto py-16 px-4">
          <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-lg p-10 border border-gray-200/40">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 font-['Plus_Jakarta_Sans'] text-center">
              Why Choose Our ${displayName}
            </h2>
            
            {content.paragraph1 && (
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">{content.paragraph1}</p>
              </div>
            )}
            
            {content.paragraph2 && (
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">{content.paragraph2}</p>
              </div>
            )}
            
            {content.paragraph3 && (
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">{content.paragraph3}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Process Section */`)}`;
        }
      );
    }
    
    // Write the updated content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
    
    return true;
  } catch (error) {
    console.error(`Error updating ${filePath}:`, error);
    return false;
  }
};

// Update all service pages
for (const page of servicePages) {
  const filePath = path.join(pagesDir, page.file);
  
  // Get display name from the file name
  const displayName = page.file
    .replace('.jsx', '')
    .replace(/([A-Z])/g, ' $1')
    .trim();
  
  if (fs.existsSync(filePath)) {
    updateServicePage(filePath, page.docId, displayName);
  } else {
    console.log(`File not found: ${filePath}`);
  }
}

console.log('All service pages updated with Firebase content sections!');
