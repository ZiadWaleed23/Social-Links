// ===== تأثير الـ 3D Tilt للكارت =====
const card = document.getElementById('tilt-card');

card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -8; 
    const rotateY = ((x - centerX) / centerX) * 8;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    card.style.transition = `transform 0.5s ease`;
});

card.addEventListener('mouseenter', () => {
    card.style.transition = `none`;
});


// ===== كود الـ Share Button الوظيفي =====
const shareBtn = document.getElementById('shareProfileBtn');

shareBtn.addEventListener('click', async () => {
    const shareData = {
        title: 'Ziad Waleed - Link in Bio',
        text: 'Check out Ziad Waleed\'s developer profile and social links!',
        url: window.location.href // بيجيب لينك الموقع بتاعك أوتوماتيك أول ما ترفعه
    };

    // لو المتصفح بيدعم الـ Native Share (زي أغلب الموبايلات)
    if (navigator.share) {
        try {
            await navigator.share(shareData);
            console.log('Profile shared successfully!');
        } catch (err) {
            console.log('Share canceled or failed: ', err);
        }
    } else {
        // لو متصفح قديم أو مش بيدعم، بيعمل كوبي للينك على طول في الـ Clipboard
        copyLinkToClipboard(shareData.url);
    }
});

function copyLinkToClipboard(url) {
    navigator.clipboard.writeText(url).then(() => {
        alert('Link copied to clipboard! Share it with anyone.');
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Could not copy link automatically.');
    });
}