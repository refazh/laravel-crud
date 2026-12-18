const lessons = [
  {
    "id": "intro",
    "title": "Mulai belajar",
    "desc": "Buat aplikasi manajemen mahasiswa dengan Laravel, Laragon, MySQL, dan Blade, dari instalasi sampai dashboard.",
    "blocks": [
      [
        "html",
        "<div class=\"tags\"><span class=\"tag\">Laravel</span><span class=\"tag\">Laragon</span><span class=\"tag\">MySQL</span><span class=\"tag\">Blade</span></div>"
      ],
      [
        "h",
        "Hasil akhir"
      ],
      [
        "preview"
      ],
      [
        "p",
        "Dua halaman utama: Dashboard untuk ringkasan data dan Data Mahasiswa untuk mengelola data. Kita memakai satu tabel dan HTML/CSS sederhana agar fokus pada Laravel."
      ],
      [
        "h",
        "Apa itu CRUD?"
      ],
      [
        "table",
        [
          "Operasi",
          "SQL",
          "Contoh"
        ],
        [
          [
            "Create",
            "INSERT",
            "Tambah mahasiswa"
          ],
          [
            "Read",
            "SELECT",
            "Lihat mahasiswa"
          ],
          [
            "Update",
            "UPDATE",
            "Edit mahasiswa"
          ],
          [
            "Delete",
            "DELETE",
            "Hapus mahasiswa"
          ]
        ]
      ],
      [
        "h",
        "Arsitektur MVC"
      ],
      [
        "html",
        "<div class=\"flow\"><div><b>Route</b><small>Menerima URL</small></div><div><b>Controller</b><small>Memproses request</small></div><div><b>Model</b><small>Mengelola MySQL</small></div><div><b>View</b><small>Menampilkan halaman</small></div></div>"
      ],
      [
        "p",
        "Migration mendefinisikan struktur tabel. Eloquent ORM menyediakan operasi database tanpa harus menulis SQL manual. Blade menggabungkan HTML dan data Laravel."
      ],
      [
        "tip",
        "Ikuti materi berurutan. Command dijalankan di terminal, bukan SQL editor, kecuali jika diberi label SQL."
      ]
    ]
  },
  {
    "id": "setup",
    "title": "Instalasi & project",
    "desc": "Siapkan lingkungan lokal dan buat project Laravel kosong.",
    "blocks": [
      [
        "h",
        "1. Jalankan Laragon"
      ],
      [
        "p",
        "Buka Laragon dan klik Start All. Buka Terminal dari Laragon. Pastikan PHP dan Composer tersedia."
      ],
      [
        "code",
        "Terminal",
        "php -v\ncomposer -V"
      ],
      [
        "h",
        "2. Buat project"
      ],
      [
        "code",
        "Terminal",
        "cd C:\\laragon\\www\ncomposer create-project laravel/laravel student-crud\ncd student-crud\ncode ."
      ],
      [
        "p",
        "Composer menginstal framework dan dependensi. code . membuka folder di VS Code jika tersedia."
      ],
      [
        "h",
        "3. Jalankan aplikasi"
      ],
      [
        "code",
        "Terminal",
        "php artisan serve"
      ],
      [
        "p",
        "Buka http://127.0.0.1:8000 di browser. Biarkan server berjalan pada terminal pertama, lalu gunakan terminal kedua untuk command selanjutnya."
      ],
      [
        "note",
        "Versi Laravel yang terinstal bergantung pada versi PHP dan Composer. Jika instalasi gagal karena versi PHP, periksa persyaratan Laravel dan ubah versi PHP di Laragon."
      ]
    ]
  },
  {
    "id": "database",
    "title": "Database MySQL",
    "desc": "Buat database dan hubungkan ke Laravel.",
    "blocks": [
      [
        "h",
        "1. Buat database"
      ],
      [
        "p",
        "Klik Database di Laragon. Gunakan database manager seperti HeidiSQL dan jalankan SQL berikut."
      ],
      [
        "code",
        "SQL editor",
        "CREATE DATABASE student_crud;"
      ],
      [
        "h",
        "2. Edit file .env"
      ],
      [
        "p",
        "Ganti pengaturan database yang sudah ada dengan konfigurasi berikut. Hindari DB_CONNECTION ganda."
      ],
      [
        "code",
        ".env",
        "DB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_PORT=3306\nDB_DATABASE=student_crud\nDB_USERNAME=root\nDB_PASSWORD="
      ],
      [
        "note",
        "Ini contoh konfigurasi lokal MySQL. Sesuaikan port, username, dan password jika berbeda. Jangan menggunakan password kosong di produksi."
      ],
      [
        "code",
        "Terminal",
        "php artisan config:clear"
      ],
      [
        "h",
        "Struktur tabel students"
      ],
      [
        "table",
        [
          "Kolom",
          "Tipe",
          "Keterangan"
        ],
        [
          [
            "id",
            "BIGINT",
            "Primary key"
          ],
          [
            "nim",
            "VARCHAR",
            "Unik"
          ],
          [
            "name",
            "VARCHAR",
            "Nama"
          ],
          [
            "major",
            "VARCHAR",
            "Prodi"
          ],
          [
            "created_at / updated_at",
            "TIMESTAMP",
            "Waktu pencatatan"
          ]
        ]
      ],
      [
        "p",
        "Tabel akan dibuat oleh migration pada materi selanjutnya. Tidak perlu membuatnya secara manual."
      ]
    ]
  },
  {
    "id": "model",
    "title": "Model & migration",
    "desc": "Tentukan struktur tabel dan model Student.",
    "blocks": [
      [
        "h",
        "1. Generate file"
      ],
      [
        "code",
        "Terminal",
        "php artisan make:model Student -mcr"
      ],
      [
        "p",
        "-m membuat migration, -c membuat controller, dan -r menghasilkan resource controller."
      ],
      [
        "h",
        "2. Migration"
      ],
      [
        "p",
        "Buka file migration create_students_table baru di database/migrations. Ganti method up() saja. Biarkan method down() bawaan."
      ],
      [
        "code",
        "database/migrations/..._create_students_table.php",
        "public function up(): void\n{\n    Schema::create('students', function (Blueprint $table) {\n        $table->id();\n        $table->string('nim')->unique();\n        $table->string('name');\n        $table->string('major');\n        $table->timestamps();\n    });\n}"
      ],
      [
        "code",
        "Terminal",
        "php artisan migrate\nphp artisan migrate:status"
      ],
      [
        "h",
        "3. Model"
      ],
      [
        "code",
        "app/Models/Student.php",
        "<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n\nclass Student extends Model\n{\n    protected $fillable = ['nim', 'name', 'major'];\n}"
      ],
      [
        "p",
        "$fillable mengizinkan field tersebut ditulis melalui create() dan update(). Laravel menghubungkan model Student dengan tabel students."
      ]
    ]
  },
  {
    "id": "controller",
    "title": "Routes & controller",
    "desc": "Implementasikan semua operasi CRUD melalui resource controller.",
    "blocks": [
      [
        "h",
        "1. Route"
      ],
      [
        "code",
        "routes/web.php",
        "<?php\n\nuse Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\StudentController;\n\nRoute::redirect('/', '/students');\nRoute::resource('students', StudentController::class)\n    ->except(['show']);"
      ],
      [
        "code",
        "Terminal",
        "php artisan route:list"
      ],
      [
        "table",
        [
          "HTTP",
          "URL",
          "Method"
        ],
        [
          [
            "GET",
            "/students",
            "index"
          ],
          [
            "GET",
            "/students/create",
            "create"
          ],
          [
            "POST",
            "/students",
            "store"
          ],
          [
            "GET",
            "/students/{student}/edit",
            "edit"
          ],
          [
            "PUT/PATCH",
            "/students/{student}",
            "update"
          ],
          [
            "DELETE",
            "/students/{student}",
            "destroy"
          ]
        ]
      ],
      [
        "h",
        "2. Controller"
      ],
      [
        "p",
        "Ganti seluruh isi StudentController.php dengan kode berikut."
      ],
      [
        "code",
        "app/Http/Controllers/StudentController.php",
        "<?php\n\nnamespace App\\Http\\Controllers;\n\nuse App\\Models\\Student;\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Validation\\Rule;\n\nclass StudentController extends Controller\n{\n    public function index()\n    {\n        $students = Student::latest()->get();\n        return view('students.index', compact('students'));\n    }\n\n    public function create()\n    {\n        return view('students.form');\n    }\n\n    public function store(Request $request)\n    {\n        $data = $request->validate([\n            'nim' => 'required|string|max:255|unique:students,nim',\n            'name' => 'required|string|max:255',\n            'major' => 'required|string|max:255',\n        ]);\n\n        Student::create($data);\n        return redirect()->route('students.index');\n    }\n\n    public function edit(Student $student)\n    {\n        return view('students.form', compact('student'));\n    }\n\n    public function update(Request $request, Student $student)\n    {\n        $data = $request->validate([\n            'nim' => ['required', 'string', 'max:255',\n                Rule::unique('students', 'nim')->ignore($student->id)],\n            'name' => 'required|string|max:255',\n            'major' => 'required|string|max:255',\n        ]);\n\n        $student->update($data);\n        return redirect()->route('students.index');\n    }\n\n    public function destroy(Student $student)\n    {\n        $student->delete();\n        return redirect()->route('students.index');\n    }\n}"
      ],
      [
        "table",
        [
          "Method",
          "Fungsi"
        ],
        [
          [
            "index()",
            "Ambil semua data"
          ],
          [
            "create()",
            "Tampilkan form tambah"
          ],
          [
            "store()",
            "Validasi dan simpan"
          ],
          [
            "edit()",
            "Tampilkan form edit"
          ],
          [
            "update()",
            "Validasi dan ubah"
          ],
          [
            "destroy()",
            "Hapus data"
          ]
        ]
      ],
      [
        "tip",
        "Student $student menggunakan route model binding untuk mengambil record berdasarkan ID pada URL. compact() mengirimkan variabel ke view."
      ]
    ]
  },
  {
    "id": "view",
    "title": "Blade & halaman CRUD",
    "desc": "Buat layout, tabel mahasiswa, dan form tambah/edit yang digunakan ulang.",
    "blocks": [
      [
        "h",
        "1. Layout utama"
      ],
      [
        "p",
        "Buat layout.blade.php di resources/views. Semua halaman memakai layout ini."
      ],
      [
        "code",
        "resources/views/layout.blade.php",
        "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Student Management</title>\n    <style>\n        * { box-sizing: border-box; }\n        body { margin: 0; font: 16px Arial; background: #f4f6f9; color: #222; }\n        nav { background: white; padding: 18px; border-bottom: 1px solid #ddd; }\n        nav a { margin-right: 20px; color: #bd2c25; text-decoration: none; }\n        main { max-width: 960px; margin: 32px auto; padding: 0 16px; }\n        .panel { background: white; padding: 20px; border: 1px solid #ddd; border-radius: 8px; overflow: auto; }\n        table { width: 100%; border-collapse: collapse; margin-top: 16px; }\n        td, th { text-align: left; border-bottom: 1px solid #ddd; padding: 12px; }\n        input { padding: 10px; width: 100%; max-width: 420px; display: block; margin: 8px 0 16px; }\n        button, .btn { background: #bd2c25; color: white; padding: 9px 12px; border: 0; border-radius: 5px; cursor: pointer; text-decoration: none; display: inline-block; }\n        .error { color: #b42318; }\n    </style>\n</head>\n<body>\n    <nav>\n        <a href=\"{{ url('/') }}\">Dashboard</a>\n        <a href=\"{{ route('students.index') }}\">Data Mahasiswa</a>\n    </nav>\n    <main>@yield('content')</main>\n</body>\n</html>"
      ],
      [
        "h",
        "2. Daftar mahasiswa"
      ],
      [
        "p",
        "Buat folder students di resources/views dan file index.blade.php."
      ],
      [
        "code",
        "resources/views/students/index.blade.php",
        "@extends('layout')\n\n@section('content')\n<h1>Data Mahasiswa</h1>\n<div class=\"panel\">\n    <a class=\"btn\" href=\"{{ route('students.create') }}\">Tambah</a>\n    <table>\n        <thead>\n            <tr><th>NIM</th><th>Nama</th><th>Prodi</th><th>Aksi</th></tr>\n        </thead>\n        <tbody>\n            @forelse ($students as $student)\n                <tr>\n                    <td>{{ $student->nim }}</td>\n                    <td>{{ $student->name }}</td>\n                    <td>{{ $student->major }}</td>\n                    <td>\n                        <a href=\"{{ route('students.edit', $student) }}\">Edit</a>\n                        <form method=\"POST\"\n                              action=\"{{ route('students.destroy', $student) }}\"\n                              style=\"display:inline\"\n                              onsubmit=\"return confirm('Hapus data ini?')\">\n                            @csrf\n                            @method('DELETE')\n                            <button>Hapus</button>\n                        </form>\n                    </td>\n                </tr>\n            @empty\n                <tr><td colspan=\"4\">Belum ada data.</td></tr>\n            @endforelse\n        </tbody>\n    </table>\n</div>\n@endsection"
      ],
      [
        "h",
        "3. Form tambah dan edit"
      ],
      [
        "code",
        "resources/views/students/form.blade.php",
        "@extends('layout')\n\n@section('content')\n<h1>{{ isset($student) ? 'Edit Mahasiswa' : 'Tambah Mahasiswa' }}</h1>\n<div class=\"panel\">\n    @if ($errors->any())\n        <ul class=\"error\">\n            @foreach ($errors->all() as $error)\n                <li>{{ $error }}</li>\n            @endforeach\n        </ul>\n    @endif\n\n    <form method=\"POST\" action=\"{{ isset($student)\n        ? route('students.update', $student)\n        : route('students.store') }}\">\n        @csrf\n        @if (isset($student))\n            @method('PUT')\n        @endif\n\n        <label for=\"nim\">NIM</label>\n        <input id=\"nim\" name=\"nim\" value=\"{{ old('nim', $student->nim ?? '') }}\" required>\n\n        <label for=\"name\">Nama</label>\n        <input id=\"name\" name=\"name\" value=\"{{ old('name', $student->name ?? '') }}\" required>\n\n        <label for=\"major\">Program Studi</label>\n        <input id=\"major\" name=\"major\" value=\"{{ old('major', $student->major ?? '') }}\" required>\n\n        <button>Simpan</button>\n        <a href=\"{{ route('students.index') }}\">Batal</a>\n    </form>\n</div>\n@endsection"
      ],
      [
        "h",
        "Sintaks Blade"
      ],
      [
        "table",
        [
          "Sintaks",
          "Fungsi"
        ],
        [
          [
            "{{ $var }}",
            "Tampilkan nilai dengan escaping"
          ],
          [
            "@extends",
            "Gunakan layout"
          ],
          [
            "@section / @yield",
            "Tentukan dan tampilkan bagian konten"
          ],
          [
            "@csrf",
            "Lindungi form"
          ],
          [
            "@method",
            "Gunakan PUT atau DELETE"
          ],
          [
            "@forelse",
            "Loop data atau tampilkan keadaan kosong"
          ]
        ]
      ],
      [
        "tip",
        "Buka http://127.0.0.1:8000/students. Coba tambah, edit, dan hapus data sebelum lanjut membuat dashboard."
      ]
    ]
  },
  {
    "id": "dashboard",
    "title": "Dashboard sederhana",
    "desc": "Buat statistik yang dihitung langsung dari database.",
    "blocks": [
      [
        "h",
        "1. Generate controller"
      ],
      [
        "code",
        "Terminal",
        "php artisan make:controller DashboardController"
      ],
      [
        "h",
        "2. Ambil ringkasan data"
      ],
      [
        "code",
        "app/Http/Controllers/DashboardController.php",
        "<?php\n\nnamespace App\\Http\\Controllers;\n\nuse App\\Models\\Student;\n\nclass DashboardController extends Controller\n{\n    public function index()\n    {\n        $totalStudents = Student::count();\n        $totalMajors = Student::distinct()->count('major');\n        $recentStudents = Student::latest()->take(5)->get();\n\n        return view('dashboard', compact(\n            'totalStudents', 'totalMajors', 'recentStudents'\n        ));\n    }\n}"
      ],
      [
        "p",
        "count() menghitung jumlah record, distinct() menghitung prodi yang berbeda, dan take(5) membatasi data menjadi lima mahasiswa terbaru."
      ],
      [
        "h",
        "3. Ganti route utama"
      ],
      [
        "p",
        "Ganti isi routes/web.php. Hapus route redirect sebelumnya."
      ],
      [
        "code",
        "routes/web.php",
        "<?php\n\nuse Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\StudentController;\nuse App\\Http\\Controllers\\DashboardController;\n\nRoute::get('/', [DashboardController::class, 'index'])\n    ->name('dashboard');\n\nRoute::resource('students', StudentController::class)\n    ->except(['show']);"
      ],
      [
        "h",
        "4. Tampilan dashboard"
      ],
      [
        "code",
        "resources/views/dashboard.blade.php",
        "@extends('layout')\n\n@section('content')\n<h1>Dashboard</h1>\n\n<div style=\"display:flex; gap:16px; flex-wrap:wrap; margin-bottom:20px\">\n    <div class=\"panel\" style=\"flex:1; min-width:180px\">\n        Total Mahasiswa\n        <h2>{{ $totalStudents }}</h2>\n    </div>\n    <div class=\"panel\" style=\"flex:1; min-width:180px\">\n        Total Program Studi\n        <h2>{{ $totalMajors }}</h2>\n    </div>\n</div>\n\n<div class=\"panel\">\n    <h2>Mahasiswa Terbaru</h2>\n    <a class=\"btn\" href=\"{{ route('students.index') }}\">Lihat Semua</a>\n    <table>\n        <thead>\n            <tr><th>NIM</th><th>Nama</th><th>Prodi</th></tr>\n        </thead>\n        <tbody>\n            @forelse ($recentStudents as $student)\n                <tr>\n                    <td>{{ $student->nim }}</td>\n                    <td>{{ $student->name }}</td>\n                    <td>{{ $student->major }}</td>\n                </tr>\n            @empty\n                <tr><td colspan=\"3\">Belum ada data.</td></tr>\n            @endforelse\n        </tbody>\n    </table>\n</div>\n@endsection"
      ],
      [
        "preview"
      ],
      [
        "tip",
        "Buka http://127.0.0.1:8000. Tambahkan mahasiswa di halaman CRUD, lalu kembali ke dashboard. Total dan data terbaru akan mengikuti database."
      ]
    ]
  },
  {
    "id": "testing",
    "title": "Testing & troubleshooting",
    "desc": "Periksa hasil CRUD dan pelajari solusi error yang sering muncul.",
    "blocks": [
      [
        "h",
        "Checklist pengujian"
      ],
      [
        "table",
        [
          "Pengujian",
          "Hasil yang diharapkan"
        ],
        [
          [
            "Tambah mahasiswa",
            "Record baru muncul"
          ],
          [
            "NIM sama",
            "Validasi menolak duplikat"
          ],
          [
            "Kolom kosong",
            "Form menolak data kosong"
          ],
          [
            "Edit data",
            "Perubahan tersimpan"
          ],
          [
            "Hapus data",
            "Record hilang setelah konfirmasi"
          ],
          [
            "Dashboard",
            "Total dan daftar terbaru sesuai database"
          ]
        ]
      ],
      [
        "h",
        "Periksa data lewat Tinker"
      ],
      [
        "code",
        "Terminal",
        "php artisan tinker"
      ],
      [
        "code",
        "Tinker (PHP)",
        "App\\Models\\Student::all();\nApp\\Models\\Student::count();\nexit"
      ],
      [
        "h",
        "Masalah umum"
      ],
      [
        "table",
        [
          "Error",
          "Solusi"
        ],
        [
          [
            "Connection refused",
            "Pastikan MySQL aktif dan port DB benar"
          ],
          [
            "Unknown database",
            "Buat database student_crud"
          ],
          [
            "Table not found",
            "Jalankan php artisan migrate"
          ],
          [
            "View not found",
            "Periksa folder dan nama file Blade"
          ],
          [
            "419 Page Expired",
            "Pastikan form punya @csrf dan session bekerja"
          ],
          [
            "404 Not Found",
            "Periksa URL dan php artisan route:list"
          ],
          [
            "Class not found",
            "Periksa namespace dan import class"
          ],
          [
            "MassAssignmentException",
            "Periksa $fillable pada model"
          ]
        ]
      ],
      [
        "h",
        "Bersihkan cache"
      ],
      [
        "code",
        "Terminal",
        "php artisan optimize:clear"
      ],
      [
        "note",
        "Jangan memakai migrate:fresh pada database berisi data penting. Command ini menghapus seluruh tabel sebelum migration dijalankan kembali."
      ],
      [
        "p",
        "Latihan lanjutan: tambahkan kolom email melalui migration baru, kemudian sesuaikan model, controller, dan form."
      ]
    ]
  }
];
const commands = [
  [
    "Setup",
    "php -v",
    "Periksa versi PHP."
  ],
  [
    "Setup",
    "composer -V",
    "Periksa versi Composer."
  ],
  [
    "Setup",
    "composer create-project laravel/laravel student-crud",
    "Instal project Laravel baru."
  ],
  [
    "Setup",
    "composer install",
    "Instal dependensi project yang sudah ada."
  ],
  [
    "Setup",
    "php artisan serve",
    "Jalankan server lokal."
  ],
  [
    "Setup",
    "php artisan key:generate",
    "Buat APP_KEY apabila belum tersedia pada project baru."
  ],
  [
    "Generate",
    "php artisan make:model Student -mcr",
    "Buat model, migration, dan resource controller."
  ],
  [
    "Generate",
    "php artisan make:model Student",
    "Buat model."
  ],
  [
    "Generate",
    "php artisan make:migration create_students_table",
    "Buat migration."
  ],
  [
    "Generate",
    "php artisan make:controller StudentController --resource",
    "Buat resource controller."
  ],
  [
    "Generate",
    "php artisan make:controller DashboardController",
    "Buat controller dashboard."
  ],
  [
    "Generate",
    "php artisan make:seeder StudentSeeder",
    "Buat file seeder data contoh."
  ],
  [
    "Database",
    "php artisan migrate",
    "Jalankan migration yang belum dijalankan."
  ],
  [
    "Database",
    "php artisan migrate:status",
    "Lihat status migration."
  ],
  [
    "Database",
    "php artisan migrate:rollback",
    "Batalkan batch migration terakhir. Dapat menghapus data sesuai method down()."
  ],
  [
    "Database",
    "php artisan migrate:fresh",
    "BAHAYA: hapus semua tabel lalu jalankan migration. Hanya untuk database latihan yang aman direset."
  ],
  [
    "Database",
    "php artisan db:seed",
    "Jalankan seeder yang dikonfigurasi."
  ],
  [
    "Debug",
    "php artisan route:list",
    "Lihat daftar route."
  ],
  [
    "Debug",
    "php artisan tinker",
    "Buka shell PHP interaktif."
  ],
  [
    "Debug",
    "php artisan config:clear",
    "Bersihkan cache konfigurasi."
  ],
  [
    "Debug",
    "php artisan optimize:clear",
    "Bersihkan cache Laravel."
  ],
  [
    "Debug",
    "php artisan --version",
    "Periksa versi Laravel."
  ],
  [
    "Debug",
    "php artisan list",
    "Lihat seluruh command Artisan."
  ],
  [
    "Debug",
    "php artisan help migrate",
    "Lihat bantuan command migrate."
  ]
];
