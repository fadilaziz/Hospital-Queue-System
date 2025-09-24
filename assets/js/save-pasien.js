// Fungsi Tambah Data Pasien
function savePasien() {
    // Mengambil data dari radio button jenisKelamin
    const genderElements = document.getElementsByName('jenisKelamin');
    let selectedGender = '';
    for (const genderElement of genderElements) {
        if (genderElement.checked) {
            selectedGender = genderElement.value;
            break;
        }
    }
    //Capture Data
    let namaLengkap = document.querySelector('#nama-lengkap').value;
    let nik = document.querySelector('#nik').value;
    let jenisKelamin = selectedGender; // Ambil data dari validasi radio button
    let tanggalLahir = document.querySelector('#tanggal-lahir').value;
    let alamat = document.querySelector('#alamat').value;
    let genderPhoto;
    if (jenisKelamin == 'Laki-laki') {
        genderPhoto = 'male.jpg';
    } else {
        genderPhoto = 'female.jpg';
    }
    let photoName = genderPhoto;
    
    console.log(photoName);

    // validasi Data
    let arr =false;
    let msg =''; 

    if (namaLengkap === '' || namaLengkap === undefined || namaLengkap === null) {
        arr = true;
        msg += 'Nama lengkap wajib diisi!\n';
    }
    if (nik === '' || nik === undefined || nik === null) {
      arr = true;
      msg += 'NIK wajib diisi!\n';
    }
    if (tanggalLahir === '' || tanggalLahir === undefined || tanggalLahir === null) {
        arr = true;
        msg += 'Tanggal lahir wajib diisi!\n';
    }
    if (jenisKelamin === '' || jenisKelamin === undefined || jenisKelamin === null) {
        arr = true;
        msg += 'Jenis kelamin wajib diisi!\n';
    }
    if (alamat === '' || alamat === undefined || alamat === null) {
        arr = true;
        msg += 'Alamat wajib diisi!\n';
    }

    const alertNotification = document.querySelector('#alert');
    const pesanAlert = document.createElement('p');
    console.log(alertNotification);

    console.log(msg);

    if (arr) {
        pesanAlert.textContent = msg;
        console.log(pesanAlert);
        alertNotification.appendChild(pesanAlert);
        pesanAlert.classList.add('text-sm');
        alertNotification.classList.remove('hidden');
        setTimeout(() => {
            pesanAlert.remove();
            alertNotification.classList.add('hidden');
        }, 2000);
        return;
    }

    //proses simpan data
    let req_body = {
        nama_lengkap: namaLengkap,
        nik: nik,
        jenis_kelamin: jenisKelamin,
        tanggal_lahir: tanggalLahir,
        alamat: alamat,
        photo: photoName
    };
    console.log(req_body);

    fetch(`save_pasien.php`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json; charset=UTF-8'
    },
    body: JSON.stringify(req_body),
        }).then(response => {
        if (response.ok) {
            response.text().then(response => {
                console.log(response);
            });
        }
    });

    //reset form
    document.querySelector('#nama-lengkap').value = '';
    document.querySelector('#nik').value = '';
    document.querySelector('#tanggal-lahir').value = '';
    document.querySelector('#alamat').value = '';
    genderElements.forEach(el => el.checked = false);
    
    pesanAlert.textContent = 'Data pasien berhasil disimpan!';
    alertNotification.appendChild(pesanAlert);
    alertNotification.classList.remove('hidden');
    setTimeout(() => {
        pesanAlert.remove();
        alertNotification.classList.add('hidden');
    }, 2000);
  }


  //Fungsi Hapus Pasien 
  function HapusPasien() {
      
  }
    
  