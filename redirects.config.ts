const redirectsPlugin = [
  '@docusaurus/plugin-client-redirects',
  {
    redirects: [
      { from: '/jdl/', to: '/jdl/intro' },
      {
        from: ['/cloudcaptain.html', '/boxfuse.html', '/boxfuse/'],
        to: '/cloudcaptain/',
      },
      {
        from: '/configuring_a_corporate_proxy.html',
        to: '/configuring-a-corporate-proxy/',
      },
      {
        from: '/configuring_ide_eclipse.html',
        to: '/configuring-ide-eclipse/',
      },
      { from: '/configuring_ide_idea.html', to: '/configuring-ide-idea/' },
      {
        from: '/configuring_ide_netbeans.html',
        to: '/configuring-ide-netbeans/',
      },
      {
        from: '/configuring_ide.html',
        to: '/configuring-ide/',
      },
      {
        from: ['/thanks.html', '/thanks/'],
        to: '/contributing-companies/',
      },
      { from: '/creating_an_app.html', to: '/creating-an-app/' },
      { from: '/creating_an_entity.html', to: '/creating-an-entity/' },
      {
        from: ['/customizing_bootstrap.html', '/customizing-bootstrap-3/', '/customizing-bootstrap-4/'],
        to: '/customizing-bootstrap/',
      },
      { from: '/docker_compose.html', to: '/docker-compose/' },
      { from: '/docker_hub.html', to: '/docker-hub/' },
      {
        from: '/installing_new_languages.html',
        to: '/installing-new-languages/',
      },
      {
        from: ['/jhipster_uml.html', '/jhipster-uml/'],
        to: '/jdl/intro',
      },
      {
        from: '/managing_relationships.html',
        to: '/managing-relationships/',
      },
      { from: '/running_tests.html', to: '/running-tests/' },
      {
        from: '/setting_up_ci_jenkins2.html',
        to: '/setting-up-ci-jenkins2/',
      },
      { from: '/setting_up_ci_linux.html', to: '/setting-up-ci-linux/' },
      {
        from: '/setting_up_ci_windows.html',
        to: '/setting-up-ci-windows/',
      },
      { from: '/setting_up_ci.html', to: '/setting-up-ci/' },
      { from: '/tech_stack.html', to: '/tech-stack/' },
      {
        from: ['/using_angularjs.html', '/using-angularjs/'],
        to: '/using-angular/',
      },
      { from: '/using-uaa/', to: '/security/' },
      { from: '/using_cassandra.html', to: '/using-cassandra/' },
      { from: '/using_couchbase.html', to: '/using-couchbase/' },
      { from: '/using_dtos.html', to: '/using-dtos/' },
      { from: '/using_elasticsearch.html', to: '/using-elasticsearch/' },
      { from: '/using_kafka.html', to: '/using-kafka/' },
      { from: '/using_mongodb.html', to: '/using-mongodb/' },
      { from: '/using_oracle.html', to: '/using-oracle/' },
      { from: '/using_pulsar.html', to: '/using-pulsar/' },
      { from: '/using_websockets.html', to: '/using-websockets/' },
      { from: '/using_neo4j.html', to: '/using-neo4j/' },
      { from: '/video_tutorial.html', to: '/video-tutorial/' },
      {
        from: [
          '/creating_a_blueprint.html',
          '/modules/creating_a_blueprint.html',
        ],
        to: '/modules/creating-a-blueprint/',
      },
      {
        from: ['/creating_a_module.html', '/modules/creating_a_module.html'],
        to: '/modules/creating-a-module/',
      },
      {
        from: [
          '/extending_and_customizing.html',
          '/modules/extending_and_customizing.html',
        ],
        to: '/modules/extending-and-customizing/',
      },
      {
        from: [
          '/official-blueprints.html',
          '/modules/official-blueprints.html',
        ],
        to: '/modules/official-blueprints/',
      },
      {
        from: '/companies-using-jhipster/companies-using-jhipster.html',
        to: '/companies-using-jhipster/',
      },
      {
        from: '/2022/09/02/jhipster-release-7.9.4.html',
        to: '/2023/09/05/jhipster-release-7.9.4.html',
      },
      {
        from: '/2024/12/23/jhipster-release-8.9.0.html',
        to: '/2025/02/08/jhipster-release-8.9.0.html',
      },
      {
        from: '/blueprints/quarkus.html',
        to: '/blueprints/quarkus/',
      },
      {
        from: '/artwork.html',
        to: '/artwork/',
      },
      {
        from: '/modules/marketplace.html',
        to: '/modules/marketplace/',
      },
      {
        from: '/clever-cloud.html',
        to: '/clever-cloud/',
      },
      {
        from: '/configuring-ide-eclipse-gradle.html',
        to: '/configuring-ide-eclipse-gradle/',
      },
      {
        from: '/development.html',
        to: '/development/',
      },
      {
        from: '/doing-api-first-development.html',
        to: '/doing-api-first-development/',
      },
      {
        from: '/fisher.html',
        to: '/fisher/',
      },
      {
        from: '/fisherman.html',
        to: '/fisherman/',
      },
      {
        from: '/help.html',
        to: '/help/',
      },
      {
        from: '/heroku.html',
        to: '/heroku/',
      },
      {
        from: '/installation.html',
        to: '/installation/',
      },
      {
        from: '/kubernetes.html',
        to: '/kubernetes/',
      },
      {
        from: '/meetups.html',
        to: '/meetups/',
      },
      {
        from: '/oh-my-zsh.html',
        to: '/oh-my-zsh/',
      },
      {
        from: '/policies.html',
        to: '/policies/',
      },
      {
        from: '/production.html',
        to: '/production/',
      },
      {
        from: '/profiles.html',
        to: '/profiles/',
      },
      {
        from: '/releases.html',
        to: '/releases/',
      },
      {
        from: '/screenshots.html',
        to: '/screenshots/',
      },
      {
        from: '/security.html',
        to: '/security/',
      },
      {
        from: '/shell-plugins.html',
        to: '/shell-plugins/',
      },
      {
        from: '/showcase.html',
        to: '/showcase/',
      },
      {
        from: [
          '/tips/017_tip_repl_with_the_remote_shell.html',
          '/tips/021_tip_prevent_error_and_hanging_on_windows_when_using_gradle.html',
        ],
        to: '/tips/',
      },
      {
        from: '/tips/006_tips_enable_cross_origin_requests.html',
        to: '/separating-front-end-and-api/',
      },
      { from: '/tips/014_tip_using_mariadb.html', to: '/development/' },
      {
        from: '/team.html',
        to: '/team/',
      },
      {
        from: [
          '/tips/008_tips_static_swagger_docs.html',
          '/tips/010_tip_configuring_html_5_mode.html',
          '/tips/013_tip_speed_up_generator.html',
          '/tips/028_tip_ie_support.html',
        ],
        to: '/tips/',
      },
      { from: '/tips/004_tip_using_ms_sql_server.html', to: '/development/' },
      {
        from: '/tips/009_tips_using_bootswatch_themes.html',
        to: '/creating-an-app/',
      },
      {
        from: '/tips/020_tip_using_docker_containers_as_localhost_on_mac_and_windows.html',
        to: '/docker-compose/',
      },
      { from: '/tips/031_tip_e2e_intellij.html', to: '/running-tests/' },
      {
        from: '/tips/033_tip_v7_upgrade.html',
        to: '/upgrading-an-application/',
      },
      {
        from: '/tips.html',
        to: '/tips/',
      },
    ],
  },
];

export default redirectsPlugin;
