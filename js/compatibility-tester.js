/**
 * Compatibility Testing Suite
 * Tests application compatibility across different browsers and devices
 */

class CompatibilityTester {
    constructor() {
        this.testResults = [];
        this.browserInfo = this.getBrowserInfo();
        this.deviceInfo = this.getDeviceInfo();
    }

    getBrowserInfo() {
        const ua = navigator.userAgent;
        let browserName = 'Unknown';
        let browserVersion = 'Unknown';
        
        // Chrome
        if (ua.indexOf('Chrome') > -1) {
            browserName = 'Chrome';
            browserVersion = ua.match(/Chrome\/(\d+)/)?.[1] || 'Unknown';
        }
        // Firefox
        else if (ua.indexOf('Firefox') > -1) {
            browserName = 'Firefox';
            browserVersion = ua.match(/Firefox\/(\d+)/)?.[1] || 'Unknown';
        }
        // Safari
        else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
            browserName = 'Safari';
            browserVersion = ua.match(/Version\/(\d+)/)?.[1] || 'Unknown';
        }
        // Edge
        else if (ua.indexOf('Edge') > -1) {
            browserName = 'Edge';
            browserVersion = ua.match(/Edge\/(\d+)/)?.[1] || 'Unknown';
        }
        
        return {
            name: browserName,
            version: browserVersion,
            userAgent: ua,
            isMobile: /Mobile|Android|iPhone|iPad|iPod/i.test(ua),
            isTablet: /iPad|Tablet/i.test(ua),
            isDesktop: !/Mobile|Android|iPhone|iPad|iPod|Tablet/i.test(ua)
        };
    }

    getDeviceInfo() {
        return {
            platform: navigator.platform,
            screenResolution: `${screen.width}x${screen.height}`,
            viewportSize: `${window.innerWidth}x${window.innerHeight}`,
            devicePixelRatio: window.devicePixelRatio || 1,
            touchSupport: 'ontouchstart' in window,
            cookieEnabled: navigator.cookieEnabled,
            doNotTrack: navigator.doNotTrack
        };
    }

    async runCompatibilityTests() {
        console.log('🧪 Starting Compatibility Tests...');
        console.log(`Browser: ${this.browserInfo.name} ${this.browserInfo.version}`);
        console.log(`Device: ${this.deviceInfo.platform}`);
        console.log(`Screen: ${this.deviceInfo.screenResolution}`);
        
        this.testAPISupport();
        this.testCSSFeatureSupport();
        this.testHTML5FeatureSupport();
        this.testPerformanceFeatures();
        this.testMobileSpecificFeatures();
        this.testWeChatSpecificFeatures();
        
        this.generateCompatibilityReport();
    }

    testAPISupport() {
        console.log('🔧 Testing API Support...');
        
        const apiTests = [
            {
                name: 'Clipboard API',
                test: () => typeof navigator.clipboard !== 'undefined' && typeof navigator.clipboard.writeText !== 'undefined'
            },
            {
                name: 'File API',
                test: () => typeof File !== 'undefined' && typeof FileReader !== 'undefined'
            },
            {
                name: 'Drag and Drop API',
                test: () => typeof window.ondragstart !== 'undefined' && typeof window.ondrop !== 'undefined'
            },
            {
                name: 'Fetch API',
                test: () => typeof fetch !== 'undefined'
            },
            {
                name: 'Promise API',
                test: () => typeof Promise !== 'undefined'
            },
            {
                name: 'Local Storage',
                test: () => typeof localStorage !== 'undefined'
            },
            {
                name: 'Session Storage',
                test: () => typeof sessionStorage !== 'undefined'
            },
            {
                name: 'Web Workers',
                test: () => typeof Worker !== 'undefined'
            },
            {
                name: 'Service Workers',
                test: () => typeof serviceWorker !== 'undefined'
            },
            {
                name: 'Geolocation API',
                test: () => typeof navigator.geolocation !== 'undefined'
            }
        ];

        apiTests.forEach(apiTest => {
            try {
                const passed = apiTest.test();
                this.recordTest('API Support', apiTest.name, passed);
            } catch (error) {
                this.recordTest('API Support', apiTest.name, false, error.message);
            }
        });
    }

    testCSSFeatureSupport() {
        console.log('🎨 Testing CSS Feature Support...');
        
        const cssTests = [
            {
                name: 'Flexbox',
                test: () => this.testCSSProperty('flex')
            },
            {
                name: 'Grid Layout',
                test: () => this.testCSSProperty('grid')
            },
            {
                name: 'CSS Variables',
                test: () => this.testCSSProperty('color', 'var(--test)')
            },
            {
                name: 'CSS Transitions',
                test: () => this.testCSSProperty('transition')
            },
            {
                name: 'CSS Animations',
                test: () => this.testCSSProperty('animation')
            },
            {
                name: 'CSS Transforms',
                test: () => this.testCSSProperty('transform')
            },
            {
                name: 'Box Shadow',
                test: () => this.testCSSProperty('boxShadow')
            },
            {
                name: 'Border Radius',
                test: () => this.testCSSProperty('borderRadius')
            },
            {
                name: 'Opacity',
                test: () => this.testCSSProperty('opacity')
            },
            {
                name: 'Media Queries',
                test: () => window.matchMedia('(min-width: 768px)').matches !== undefined
            }
        ];

        cssTests.forEach(cssTest => {
            try {
                const passed = cssTest.test();
                this.recordTest('CSS Features', cssTest.name, passed);
            } catch (error) {
                this.recordTest('CSS Features', cssTest.name, false, error.message);
            }
        });
    }

    testCSSProperty(property, value = 'initial') {
        const element = document.createElement('div');
        element.style[property] = value;
        return element.style[property] !== '';
    }

    testHTML5FeatureSupport() {
        console.log('📄 Testing HTML5 Feature Support...');
        
        const html5Tests = [
            {
                name: 'Canvas',
                test: () => {
                    const canvas = document.createElement('canvas');
                    return !!(canvas.getContext && canvas.getContext('2d'));
                }
            },
            {
                name: 'SVG',
                test: () => {
                    return !!(document.createElementNS && document.createElementNS('http://www.w3.org/2000/svg', 'svg').createSVGRect);
                }
            },
            {
                name: 'Video',
                test: () => {
                    const video = document.createElement('video');
                    return !!video.canPlayType;
                }
            },
            {
                name: 'Audio',
                test: () => {
                    const audio = document.createElement('audio');
                    return !!audio.canPlayType;
                }
            },
            {
                name: 'Input Types',
                test: () => {
                    const input = document.createElement('input');
                    return ['date', 'time', 'month', 'week', 'datetime', 'datetime-local', 'color', 'range'].every(type => {
                        input.type = type;
                        return input.type !== 'text';
                    });
                }
            },
            {
                name: 'Form Validation',
                test: () => {
                    const form = document.createElement('form');
                    return typeof form.checkValidity === 'function';
                }
            },
            {
                name: 'History API',
                test: () => !!(window.history && window.history.pushState)
            },
            {
                name: 'LocalStorage Quota',
                test: () => {
                    try {
                        localStorage.setItem('test', 'test');
                        localStorage.removeItem('test');
                        return true;
                    } catch (e) {
                        return false;
                    }
                }
            }
        ];

        html5Tests.forEach(html5Test => {
            try {
                const passed = html5Test.test();
                this.recordTest('HTML5 Features', html5Test.name, passed);
            } catch (error) {
                this.recordTest('HTML5 Features', html5Test.name, false, error.message);
            }
        });
    }

    testPerformanceFeatures() {
        console.log('⚡ Testing Performance Features...');
        
        const perfTests = [
            {
                name: 'Performance API',
                test: () => typeof performance !== 'undefined' && typeof performance.now === 'function'
            },
            {
                name: 'Request Animation Frame',
                test: () => typeof requestAnimationFrame === 'function'
            },
            {
                name: 'Performance Memory',
                test: () => typeof performance.memory !== 'undefined'
            },
            {
                name: 'Navigation Timing',
                test: () => typeof performance.timing !== 'undefined'
            },
            {
                name: 'Resource Timing',
                test: () => typeof performance.getEntriesByType === 'function'
            },
            {
                name: 'User Timing',
                test: () => typeof performance.mark === 'function'
            },
            {
                name: 'Intersection Observer',
                test: () => typeof IntersectionObserver !== 'undefined'
            },
            {
                name: 'Resize Observer',
                test: () => typeof ResizeObserver !== 'undefined'
            },
            {
                name: 'Mutation Observer',
                test: () => typeof MutationObserver !== 'undefined'
            }
        ];

        perfTests.forEach(perfTest => {
            try {
                const passed = perfTest.test();
                this.recordTest('Performance Features', perfTest.name, passed);
            } catch (error) {
                this.recordTest('Performance Features', perfTest.name, false, error.message);
            }
        });
    }

    testMobileSpecificFeatures() {
        console.log('📱 Testing Mobile-Specific Features...');
        
        const mobileTests = [
            {
                name: 'Touch Events',
                test: () => 'ontouchstart' in window
            },
            {
                name: 'Device Orientation',
                test: () => typeof DeviceOrientationEvent !== 'undefined'
            },
            {
                name: 'Device Motion',
                test: () => typeof DeviceMotionEvent !== 'undefined'
            },
            {
                name: 'Vibration API',
                test: () => typeof navigator.vibrate === 'function'
            },
            {
                name: 'Battery API',
                test: () => typeof navigator.getBattery === 'function'
            },
            {
                name: 'Screen Orientation',
                test: () => typeof screen.orientation !== 'undefined'
            },
            {
                name: 'Fullscreen API',
                test: () => typeof document.documentElement.requestFullscreen === 'function'
            },
            {
                name: 'Viewport Units',
                test: () => {
                    const element = document.createElement('div');
                    element.style.width = '100vw';
                    return element.style.width !== '';
                }
            }
        ];

        mobileTests.forEach(mobileTest => {
            try {
                const passed = mobileTest.test();
                this.recordTest('Mobile Features', mobileTest.name, passed);
            } catch (error) {
                this.recordTest('Mobile Features', mobileTest.name, false, error.message);
            }
        });
    }

    testWeChatSpecificFeatures() {
        console.log('💬 Testing WeChat-Specific Features...');
        
        const wechatTests = [
            {
                name: 'WeChat Environment',
                test: () => /MicroMessenger/i.test(navigator.userAgent)
            },
            {
                name: 'WeChat JS Bridge',
                test: () => typeof WeixinJSBridge !== 'undefined'
            },
            {
                name: 'WeChat Version Detection',
                test: () => {
                    const match = navigator.userAgent.match(/MicroMessenger\/([\d.]+)/);
                    return match !== null && match[1] !== undefined;
                }
            },
            {
                name: 'WeChat Payment',
                test: () => typeof WeixinJSBridge !== 'undefined' && typeof WeixinJSBridge.invoke === 'function'
            },
            {
                name: 'WeChat Sharing',
                test: () => typeof WeixinJSBridge !== 'undefined' && typeof WeixinJSBridge.on === 'function'
            },
            {
                name: 'WeChat QR Code',
                test: () => typeof WeixinJSBridge !== 'undefined' && typeof WeixinJSBridge.scanQRCode === 'function'
            },
            {
                name: 'WeChat Image Preview',
                test: () => typeof WeixinJSBridge !== 'undefined' && typeof WeixinJSBridge.previewImage === 'function'
            },
            {
                name: 'WeChat Location',
                test: () => typeof WeixinJSBridge !== 'undefined' && typeof WeixinJSBridge.getLocation === 'function'
            }
        ];

        wechatTests.forEach(wechatTest => {
            try {
                const passed = wechatTest.test();
                this.recordTest('WeChat Features', wechatTest.name, passed);
            } catch (error) {
                this.recordTest('WeChat Features', wechatTest.name, false, error.message);
            }
        });
    }

    recordTest(category, name, passed, details = '') {
        const result = {
            category,
            name,
            passed,
            details,
            timestamp: new Date().toISOString()
        };
        
        this.testResults.push(result);
        
        const status = passed ? '✅' : '❌';
        console.log(`${status} [${category}] ${name}${details ? ` - ${details}` : ''}`);
    }

    generateCompatibilityReport() {
        console.log('\n📊 Compatibility Report');
        console.log('='.repeat(50));
        
        const total = this.testResults.length;
        const passed = this.testResults.filter(r => r.passed).length;
        const failed = total - passed;
        const passRate = ((passed / total) * 100).toFixed(1);
        
        console.log(`Total Tests: ${total}`);
        console.log(`Passed: ${passed} (${passRate}%)`);
        console.log(`Failed: ${failed}`);
        
        // Browser compatibility assessment
        console.log('\n🌐 Browser Compatibility Assessment:');
        console.log(`Browser: ${this.browserInfo.name} ${this.browserInfo.version}`);
        console.log(`Platform: ${this.deviceInfo.platform}`);
        console.log(`Device Type: ${this.browserInfo.isMobile ? 'Mobile' : this.browserInfo.isTablet ? 'Tablet' : 'Desktop'}`);
        
        // Feature support by category
        const categories = {};
        this.testResults.forEach(result => {
            if (!categories[result.category]) {
                categories[result.category] = { total: 0, passed: 0 };
            }
            categories[result.category].total++;
            if (result.passed) {
                categories[result.category].passed++;
            }
        });
        
        console.log('\n📋 Feature Support by Category:');
        Object.entries(categories).forEach(([category, stats]) => {
            const rate = ((stats.passed / stats.total) * 100).toFixed(1);
            console.log(`${category}: ${stats.passed}/${stats.total} (${rate}%)`);
        });
        
        // WeChat compatibility
        const wechatResults = this.testResults.filter(r => r.category === 'WeChat Features');
        const wechatPassed = wechatResults.filter(r => r.passed).length;
        const wechatSupport = wechatResults.length > 0 ? (wechatPassed / wechatResults.length * 100).toFixed(1) : 'N/A';
        console.log(`\n💬 WeChat Compatibility: ${wechatSupport}%`);
        
        // Overall compatibility score
        let compatibilityScore = parseFloat(passRate);
        if (this.browserInfo.isMobile && wechatResults.length > 0) {
            compatibilityScore = (compatibilityScore + parseFloat(wechatSupport)) / 2;
        }
        
        console.log(`\n🎯 Overall Compatibility Score: ${compatibilityScore.toFixed(1)}%`);
        
        // Recommendations
        console.log('\n💡 Recommendations:');
        if (compatibilityScore >= 90) {
            console.log('✅ Excellent compatibility! All features should work perfectly.');
        } else if (compatibilityScore >= 75) {
            console.log('✅ Good compatibility. Most features will work, some may have limited functionality.');
        } else if (compatibilityScore >= 50) {
            console.log('⚠️ Moderate compatibility. Some features may not work properly.');
        } else {
            console.log('❌ Poor compatibility. Consider updating your browser or using a different one.');
        }
        
        if (failed > 0) {
            console.log('\n❌ Failed Tests:');
            this.testResults.filter(r => !r.passed).forEach(result => {
                console.log(`  [${result.category}] ${result.name}: ${result.details || 'Feature not supported'}`);
            });
        }
        
        // Store results for later use
        window.compatibilityTestResults = {
            browserInfo: this.browserInfo,
            deviceInfo: this.deviceInfo,
            total,
            passed,
            failed,
            passRate: parseFloat(passRate),
            compatibilityScore,
            categories,
            results: this.testResults,
            timestamp: new Date().toISOString()
        };
        
        return {
            browserInfo: this.browserInfo,
            deviceInfo: this.deviceInfo,
            total,
            passed,
            failed,
            passRate: parseFloat(passRate),
            compatibilityScore,
            categories,
            results: this.testResults,
            timestamp: new Date().toISOString()
        };
    }
}

// Auto-run tests when DOM is loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const tester = new CompatibilityTester();
        tester.runCompatibilityTests();
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CompatibilityTester;
} else if (typeof window !== 'undefined') {
    window.CompatibilityTester = CompatibilityTester;
}