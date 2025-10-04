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
    
    console.log(tanggalLahir);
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

    //Reload
    // window.location.reload();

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
  function hapusPasien() {
      alert('Yakin Ingin Menghapus Data Pasien?');

      const req_body = {
        id: document.querySelector('#id').value,
      };
      console.log(req_body);

      fetch(`hapus_pasien.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8'
        },
        body: JSON.stringify(req_body),
            }).then(response => {
            if (response.ok) {
                response.text().then(response => {
                    console.log(response);
                    document.click()
                });
            }
        });

        //Reload
        window.location.reload();
  }
    

//     //Fungsi Tampil Data Pasien
//     window.onload = tampilData();

//     function tampilData() {
//     let xhr = new XMLHttpRequest();
//     xhr.open('GET', 'tampil_data.php');
//     xhr.onload = function() {
//         if (xhr.readyState == 4 && xhr.status == 200) {
//             let data = JSON.parse(xhr.responseText);
//             console.log(data);
//             let tableBody = document.querySelector('#dataPasien');
//             tableBody.innerHTML = '';
//             data.forEach((item, index) => {
//                 let row = document.createElement('tr');
//                 row.innerHTML = `
//                     <td class="px-4 py-3 text-white">${index + 1}</td>
//                     <td class="px-4 py-3 text-white">${item.nama}</td>
//                     <td class="px-4 py-3 text-white">${item.jenis_kelamin}</td>
//                     <td class="px-4 py-3 text-white">${item.alamat}</td>
//                     <td class="px-4 py-3 text-white">
//                         <button
//                             class="flex items-center justify-between px-2 py-2 text-sm font-medium leading-5 text-purple-600 rounded-lg dark:text-gray-400 focus:outline-none focus:shadow-outline-gray"
//                             aria-label="Delete"
//                             onclick="hapusPasien()"
//                           >
//                             <svg
//                               class="w-5 h-5"
//                               aria-hidden="true"
//                               fill="currentColor"
//                               viewBox="0 0 20 20"
//                             >
//                               <path
//                                 fill-rule="evenodd"
//                                 d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
//                                 clip-rule="evenodd"
//                               ></path>
//                             </svg>
//                           </button>
//                     </td>
//                 `;
//                 tableBody.appendChild(row);
//             });
//         }
//     };
//     xhr.send();
//   }