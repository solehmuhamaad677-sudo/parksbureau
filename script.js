const CONTENT = {
    pages: {
        home: `
            <div class="hero">
                <img src="https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&q=80&w=1600" class="hero-img">
                <div class="hero-text">
                    <p style="color:var(--gold); font-weight:900; letter-spacing:3px;">OFFICIAL LSSD PORTAL</p>
                    <h1>TO PROTECT &<br>TO PRESERVE.</h1>
                    <p style="font-size:20px; opacity:0.9;">Garda terdepan dalam menjaga ketertiban umum dan kelestarian ekosistem Los Santos County.</p>
                </div>
            </div>
            <div class="long-content" style="text-align:center;">
                <h2 style="border-bottom:none;">Pelayanan Profesional</h2>
                <p>Parks Bureau bukan hanya tentang patroli harian; kami adalah penjaga gerbang antara peradaban dan alam liar. Setiap deputy kami dilatih untuk menghadapi situasi paling ekstrem sekalipun demi memastikan keselamatan setiap warga.</p>
                <div style="display:flex; justify-content:center; gap:50px; margin-top:40px;">
                    <div style="text-align:center;">
                        <i class="fas fa-shield-alt" style="font-size:40px; color:var(--gold);"></i>
                        <h4 style="margin-top:15px;">KEAMANAN</h4>
                    </div>
                    <div style="text-align:center;">
                        <i class="fas fa-tree" style="font-size:40px; color:var(--gold);"></i>
                        <h4 style="margin-top:15px;">KONSERVASI</h4>
                    </div>
                    <div style="text-align:center;">
                        <i class="fas fa-ambulance" style="font-size:40px; color:var(--gold);"></i>
                        <h4 style="margin-top:15px;">SAR UNIT</h4>
                    </div>
                </div>
            </div>
        `,
        about: `
            <div class="hero" style="height:350px;">
                <img src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=1600" class="hero-img">
                <div class="hero-text"><h1>TENTANG KAMI</h1></div>
            </div>
            <div class="long-content">
                <h2>I. Sejarah & Pembentukan</h2>
                <p>Los Santos County Sheriff's Department (LSSD) telah berdiri sejak tahun 1850. Parks Bureau sendiri lahir dari kebutuhan spesifik akan pengamanan di wilayah terbuka hijau yang semakin luas. Di bawah pengawasan <b>Sgt. Deshwan Ulmeer</b> dan <b>Sgt. Maleek Issa</b>, biro ini bertransformasi menjadi unit yang sangat disiplin dan modern.</p>
                
                <h2>II. Nilai Inti & Etika</h2>
                <p>Kepercayaan publik adalah aset terbesar kami. Setiap anggota Parks Bureau diwajibkan menjunjung tinggi integritas, keberanian, dan empati. Kami menerapkan protokol pengawasan ketat terhadap setiap tindakan lapangan untuk memastikan tidak ada penyalahgunaan wewenang dalam bentuk apapun.</p>
                
                <h2>III. Wilayah Operasional</h2>
                <p>Cakupan yurisdiksi kami mencakup seluruh taman regional di Los Santos County, mulai dari perairan Alamo Sea yang tenang hingga puncak Gunung Chiliad yang bersalju. Kami bertanggung jawab atas keamanan turis, pencegahan pemburuan liar, serta penindakan aktivitas kriminal yang mencoba bersembunyi di area terpencil.</p>

                <h2>IV. Inovasi & Masa Depan</h2>
                <p>Kami menggunakan integrasi teknologi GPS, drone pengawas kebakaran, dan unit K-9 khusus pelacakan hutan. Parks Bureau terus berinovasi untuk memberikan respon cepat (Rapid Response) di area yang sulit dijangkau oleh unit patroli biasa.</p>
                
                <p style="text-align:center; opacity:0.4; margin-top:100px;">--- LSSD DOCUMENT #PB-2026 ---</p>
            </div>
        `,
        roster: `
            <div style="padding:150px 0 50px; text-align:center;">
                <h1 style="font-family:'Libre Baskerville';">ROSTER PERSONIL AKTIF</h1>
                <p style="color:#888;">Update Terakhir: Maret 2026</p>
            </div>
            <div class="table-box">
                <table>
                    <thead>
                        <tr><th>Pangkat</th><th>Nama Lengkap</th><th>Serial</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><span class="rank">SERGEANT</span></td><td><b>Maleek Issa</b></td><td>N/A</td><td style="color:green; font-weight:800;">● ON-DUTY</td></tr>
                        <tr><td><span class="rank">SERGEANT</span></td><td><b>Deshwan Ulmeer</b></td><td>N/A</td><td style="color:green; font-weight:800;">● ON-DUTY</td></tr>
                        <tr><td><span class="rank">DEPUTY</span></td><td>Melissa Anderson</td><td>N/A</td><td style="color:green; font-weight:800;">● ON-DUTY</td></tr>
        	            <tr><td><span class="rank">DEPUTY</span></td><td>Logan Rattler</td><td>N/A</td><td style="color:green; font-weight:800;">● ON-DUTY</td></tr>
        	            <tr><td><span class="rank">DEPUTY</span></td><td>Mizzel Avelyn</td><td>N/A</td><td style="color:green; font-weight:800;">● ON-DUTY</td></tr>
        	            <tr><td><span class="rank">DEPUTY</span></td><td>Russel Wayne</td><td>N/A</td><td style="color:green; font-weight:800;">● ON-DUTY</td></tr>
                    </tbody>
                </table>
            </div>
        `
    }
};

function navTo(page, el) {
    const view = document.getElementById('app-view');
    view.style.opacity = '0';
    
    document.querySelectorAll('.m-link').forEach(l => l.classList.remove('active'));
    el.classList.add('active');

    setTimeout(() => {
        view.innerHTML = CONTENT.pages[page];
        view.style.opacity = '1';
        window.scrollTo(0, 0);
    }, 400);
}

function toggleModal(show) {
    document.getElementById('modal').style.display = show ? 'flex' : 'none';
}

window.onload = () => {
    setTimeout(() => {
        document.getElementById('loader').style.transform = 'translateY(-100%)';
        navTo('home', document.querySelector('.m-link'));
    }, 2000);
};