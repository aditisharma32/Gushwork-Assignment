document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Product Carousel Toggle
    // Container: .frame-5
    // Main Image: .frame-6
    // Prev Arrow: .frame-6 .arrow-right-wrapper
    // Next Arrow: .frame-6 .img-wrapper
    // Thumbnails: .frame-7 .frame-8 (x6)
    // ----------------------------------------------------
    const productCarousel = document.querySelector('.frame-5');
    if (productCarousel) {
        const productImagesList = [
            'assets/heroimage.jpg',
            'assets/heroimage.jpg',
            'assets/heroimage.jpg',
            'assets/heroimage.jpg',
            'assets/heroimage.jpg',
            'assets/heroimage.jpg'
        ];
        
        let currentProductIndex = 0;
        const mainImageFrame = productCarousel.querySelector('.frame-6');
        const prevProductBtn = productCarousel.querySelector('.arrow-right-wrapper');
        const nextProductBtn = productCarousel.querySelector('.img-wrapper');
        const thumbnails = productCarousel.querySelectorAll('.frame-7 .frame-8');

        // Setup Initial Thumbnails
        thumbnails.forEach((thumb, index) => {
            thumb.style.cursor = 'pointer';
            
            thumb.addEventListener('click', () => {
                currentProductIndex = index;
                updateProductCarousel();
            });
        });

        const updateProductCarousel = () => {
            if (productImagesList[currentProductIndex]) {
                mainImageFrame.style.backgroundImage = `url('${productImagesList[currentProductIndex]}')`;
                mainImageFrame.style.transition = 'background-image 0.3s ease-in-out';
            }
            
            thumbnails.forEach((thumb, index) => {
                if (index === currentProductIndex) {
                    thumb.style.border = '2px solid #2b3990';
                } else {
                    thumb.style.border = '1px solid #cfd1d4';
                }
            });
        };

        // Initialize display
        updateProductCarousel();

        if (prevProductBtn) {
            prevProductBtn.style.cursor = 'pointer';
            prevProductBtn.addEventListener('click', () => {
                currentProductIndex = (currentProductIndex - 1 + productImagesList.length) % productImagesList.length;
                updateProductCarousel();
            });
        }

        if (nextProductBtn) {
            nextProductBtn.style.cursor = 'pointer';
            nextProductBtn.addEventListener('click', () => {
                currentProductIndex = (currentProductIndex + 1) % productImagesList.length;
                updateProductCarousel();
            });
        }
    }

    // ----------------------------------------------------
    // Manufacturing Process Carousel Toggle
    // Container: .frame-50
    // Tabs Container: .frame-50 .frame-28
    // Content Container: .frame-50 .frame-56 (for title, features, description)
    // Main Image: .frame-50 .frame-57
    // Prev Arrow: .frame-50 .frame-59
    // Next Arrow: .frame-50 .frame-58
    // ----------------------------------------------------
    const mfgContainer = document.querySelector('.frame-50');
    if (mfgContainer) {
        
        const mfgSteps = [
            {
                tab: "Raw Material",
                title: "High-Grade Raw Material Selection",
                desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
                features: ["PE100 grade material", "Optimal molecular weight distribution"],
                image: "assets/People.svg"
            },
            {
                tab: "Extrusion",
                title: "Advanced Extrusion Technology",
                desc: "Our extruders are equipped with the latest technology to ensure uniform melting and consistent pipe profile extrusion.",
                features: ["Computerized process control", "High throughput rates"],
                image: "assets/People.svg"
            },
            {
                tab: "Cooling",
                title: "Precision Cooling Systems",
                desc: "Multi-stage cooling baths ensure uniform cooling to eliminate internal stress and maintain perfect roundness.",
                features: ["Temperature controlled zones", "Spray bath technology"],
                image: "assets/People.svg"
            },
            {
                tab: "Sizing",
                title: "Accurate Sizing Technology",
                desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
                features: ["High-precision vacuum calibration", "Automated diameter monitoring"],
                image: "assets/People.svg"
            },
            {
                tab: "Quality Control",
                title: "Rigorous Quality the Check",
                desc: "Every pipe undergoes strict quality control checks including dimensional, pressure, and impact resistance tests.",
                features: ["Real-time automated inspection", "Comprehensive lab testing"],
                image: "assets/People.svg"
            },
            {
                tab: "Marking",
                title: "Precision Marking System",
                desc: "Clear and durable marking of specifications, standards, and production data on every pipe interval.",
                features: ["Laser marking technology", "Permanent tracking data"],
                image: "assets/People.svg"
            },
            {
                tab: "Cutting",
                title: "Automated Cutting Equipment",
                desc: "Planetary saws ensure clean, perfectly square cuts without burrs or deformation of the pipe ends.",
                features: ["Dust-free cutting process", "High-precision length control"],
                image: "assets/People.svg"
            },
            {
                tab: "Packaging",
                title: "Secure Packaging & Logistics",
                desc: "Finished pipes are securely coiled or bundled to prevent damage during transportation and storage.",
                features: ["Automated coiling machines", "UV-resistant protective wrapping"],
                image: "assets/People.svg"
            }
        ];

        let currentMfgIndex = 0;
        
        // The tabs wrapper
        const tabsWrapper = mfgContainer.querySelector('.frame-28');
        // Exclude the img.line and anything not a div
        const allTabs = Array.from(tabsWrapper.children).filter(el => el.tagName === 'DIV');
        
        const mfgImageFrame = mfgContainer.querySelector('.frame-57');
        const mfgPrevBtn = mfgContainer.querySelector('.frame-59');
        const mfgNextBtn = mfgContainer.querySelector('.frame-58');
        
        // Output elements
        const mfgTitle = mfgContainer.querySelector('.text-wrapper-28');
        const mfgDesc = mfgContainer.querySelector('.text-wrapper-29');
        const mfgFeaturesContainer = mfgContainer.querySelector('.frame-38');

        // Allow clicking on tabs directly
        allTabs.forEach((tab, index) => {
            tab.style.cursor = 'pointer';
            tab.addEventListener('click', () => {
                currentMfgIndex = index;
                updateMfgCarousel();
            });
        });

        const updateMfgCarousel = () => {
            const step = mfgSteps[currentMfgIndex];
            
            // 1. Update Tabs styles
            allTabs.forEach((tab, index) => {
                const textWrapper = tab.querySelector('div[class^="text-wrapper-"]');
                if (index === currentMfgIndex) {
                    tab.className = 'frame-51';
                    if (textWrapper) textWrapper.className = 'text-wrapper-26';
                } else {
                    tab.className = 'frame-52';
                    if (textWrapper) textWrapper.className = 'text-wrapper-27';
                }
            });

            // 2. Update Content
            if(mfgTitle) mfgTitle.textContent = step.title;
            if(mfgDesc) mfgDesc.textContent = step.desc;
            
            if(mfgFeaturesContainer) {
                mfgFeaturesContainer.innerHTML = '';
                step.features.forEach(feature => {
                    const featDiv = document.createElement('div');
                    featDiv.className = 'frame-15';
                    featDiv.innerHTML = `
                        <img class="img-2" src="assets/img-2.svg" />
                        <div class="text-wrapper-30">${feature}</div>
                    `;
                    mfgFeaturesContainer.appendChild(featDiv);
                });
            }

            // 3. Update Image
            if(mfgImageFrame) {
                mfgImageFrame.style.backgroundImage = `url('${step.image}')`;
                mfgImageFrame.style.transition = 'background-image 0.3s ease-in-out';
            }
        };

        if(mfgPrevBtn) {
            mfgPrevBtn.style.cursor = 'pointer';
            mfgPrevBtn.addEventListener('click', () => {
                currentMfgIndex = (currentMfgIndex - 1 + mfgSteps.length) % mfgSteps.length;
                updateMfgCarousel();
            });
        }

        if(mfgNextBtn) {
            mfgNextBtn.style.cursor = 'pointer';
            mfgNextBtn.addEventListener('click', () => {
                currentMfgIndex = (currentMfgIndex + 1) % mfgSteps.length;
                updateMfgCarousel();
            });
        }
        
        // Initialize display
        updateMfgCarousel();
    }
});
