function saveUser() {
    //Capture Data
    let namaLengkap = document.querySelector('#nama-lengkap').value;
    let username = document.querySelector('#username').value;
    let email = document.querySelector('#email').value;
    let jenisKelamin = document.querySelector('#jenisKelamin').value;
    let password = document.querySelector('#password').value;
    let role = document.querySelector('#role').value;
    // Mengambil data dari radio button jenisKelamin
    const genderElements = document.getElementsByName('jenisKelamin');
    let selectedGender = '';
    for (const genderElement of genderElements) {
        if (genderElement.checked) {
            selectedGender = genderElement.value;
            break;
        }
    }

    const cekGenderButton = document.querySelector('.cek-gender');
    cekGenderButton.addEventListener('click', () => {
        alert(`Jenis Kelamin: ${selectedGender}`);
    });

    // validasi Data
    let arr =false;
    let msg =''; 

    if (namaLengkap === '' || namaLengkap === undefined || namaLengkap === null) {
        arr = true;
        msg += 'Nama lengkap wajib diisi!\n';
    }
    if (username === '' || username === undefined || username === null) {
        arr = true;
        msg += 'Username wajib diisi!\n';
    }
    if (email === '' || email === undefined || email === null) {
        arr = true;
        msg += 'Email wajib diisi!\n';
    }
    if (password === '' || password === undefined || password === null) {
        arr = true;
        msg += 'Password wajib diisi!\n';
    }
    if (jenisKelamin === '' || jenisKelamin === undefined || jenisKelamin === null) {
        arr = true;
        msg += 'Jenis kelamin wajib diisi!\n';
    }
    if (role === '' || role === undefined || role === null) {
        arr = true;
        msg += 'Role wajib diisi!\n';
    }

    if (arr) {
        alert(msg);
        return;
    }

    //proses simpan data
    let req_body = {
        nama_lengkap: namaLengkap,
        username: username,
        email: email,
        jenis_kelamin: jenisKelamin,
        password: password,
        role: role
    };

    console.log(req_body);

    fetch(`save_user.php`, {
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
    document.querySelector('#username').value = '';
    document.querySelector('#email').value = '';
    document.querySelector('#jenisKelamin').value = '';
    document.querySelector('#password').value = '';
    document.querySelector('#role').value = '';

}