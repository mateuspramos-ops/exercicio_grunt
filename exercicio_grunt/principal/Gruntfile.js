module.exports = function (grunt) {

  grunt.initConfig({

    // ── Compilação do LESS ──────────────────────────────
    less: {
      development: {
        options: {
          compress: true,        // minifica o CSS gerado
          yuicompress: true,     // compressão adicional
          optimization: 2
        },
        files: {
          // 'destino': 'origem'
          'dist/css/styles.css': 'less/main.less'
        }
      }
    },

    // ── Compressão de JavaScript ────────────────────────
    uglify: {
      development: {
        files: {
          // 'destino': 'origem'
          'dist/js/main.min.js': 'js/main.js'
        }
      }
    }

  });

  // ── Carrega os plugins ──────────────────────────────
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  // ── Registra as tarefas ─────────────────────────────
  grunt.registerTask('default', ['less', 'uglify']);

};
