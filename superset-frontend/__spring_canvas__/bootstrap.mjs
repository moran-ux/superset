const P = [['can_read','Dashboard'],['can_write','Dashboard'],['can_read','Chart'],['can_write','Chart'],['can_read','Dataset'],['can_write','Dataset'],['can_read','Database'],['can_write','Database'],['can_sqllab','Superset'],['can_read','SavedQuery'],['can_write','SavedQuery'],['can_read','Tag'],['can_read','Theme'],['can_read','CssTemplate'],['can_read','AnnotationLayerRestApi'],['can_read','ReportSchedule'],['can_read','Log'],['menu_access','SQL Lab'],['menu_access','Dashboards'],['menu_access','Charts'],['menu_access','Datasets']];
const ch = (name, label, url, index, icon, childs) => ({ name, label, url, index, icon, childs });
export const bootstrap = {
  user: { username: 'admin', firstName: 'Superset', lastName: 'Admin', userId: 1, isActive: true, isAnonymous: false, email: 'admin@example.com', createdOn: '2024-01-10T09:00:00', loginCount: 42, permissions: {}, roles: { Admin: P }, groups: [] },
  common: {
    application_root: '/', static_assets_prefix: '',
    conf: { ENABLE_JAVASCRIPT_CONTROLS: false, DEFAULT_SQLLAB_LIMIT: 1000, SQL_MAX_ROW: 100000, SUPERSET_WEBSERVER_TIMEOUT: 60, ALLOWED_EXTENSIONS: ['csv', 'tsv', 'xls', 'xlsx'], SAMPLES_ROW_LIMIT: 1000, DEFAULT_TIME_FILTER: 'No filter', HTML_SANITIZATION: true, HTML_SANITIZATION_SCHEMA_EXTENSIONS: {}, DATABASE_OBJECTS_LIMIT: 100, CURRENCIES: ['USD', 'EUR', 'GBP', 'JPY'] },
    locale: 'en', feature_flags: { ENABLE_TEMPLATE_PROCESSING: true },
    language_pack: { domain: 'superset', locale_data: { superset: { '': { domain: 'superset', lang: 'en', plural_forms: 'nplurals=2; plural=(n != 1)' } } } },
    extra_categorical_color_schemes: [], extra_sequential_color_schemes: [], extra_theme_tokens: [],
    theme: { default: {}, dark: {} }, d3_format: {}, d3_time_format: {}, pdf_compression_level: 'MEDIUM',
    menu_data: {
      menu: [
        ch('Dashboards', 'Dashboards', '/dashboard/list/', 1, 'fa-columns', []),
        ch('Charts', 'Charts', '/chart/list/', 2, 'fa-bar-chart', []),
        ch('Datasets', 'Datasets', '/tablemodelview/list/', 3, 'fa-table', []),
        ch('SQL', 'SQL', undefined, 4, 'fa-flask', [
          { name: 'SQL Lab', label: 'SQL Lab', url: '/sqllab/', index: 1, icon: 'fa-flask', perm: 'can_sqllab', view: 'Superset' },
          { name: 'Saved Queries', label: 'Saved Queries', url: '/savedqueryview/list/', index: 2, icon: 'fa-save' },
          { name: 'Query History', label: 'Query History', url: '/sqllab/history/', index: 3, icon: 'fa-history' },
        ]),
      ],
      brand: { path: '/', icon: '/static/assets/images/superset-logo-horiz.png', alt: 'Superset', tooltip: '', text: '' },
      navbar_right: { show_watermark: false, bug_report_url: null, documentation_url: 'https://superset.apache.org/docs/intro', documentation_icon: 'fa-book', documentation_text: 'Documentation', version_string: '6.0.0', version_sha: 'abcdef0', build_number: null, languages: { en: { flag: 'us', name: 'English', url: '/lang/en' } }, show_language_picker: false, user_is_anonymous: false, user_info_url: '/profile/', user_login_url: '', user_logout_url: '/signout/', locale: 'en', can_access_recently_archived: false },
      settings: [
        ch('Manage', 'Manage', undefined, 2, undefined, [{ name: 'Annotation Layers', label: 'Annotation Layers', url: '/annotationlayer/list/', index: 1 }, { name: 'CSS Templates', label: 'CSS Templates', url: '/csstemplatemodelview/list/', index: 2 }]),
      ],
      environment_tag: { text: '', color: '' },
    },
  },
};
