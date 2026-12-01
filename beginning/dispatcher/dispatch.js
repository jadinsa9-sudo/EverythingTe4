class Process{
  constructor() {
    this.Id = counter++;
    this.Workload = 100 //+ Math.floor(Math.random() * 900);
    this.Name = generateName();
    this.Priority = 0;
    this.Status = '';
  }
}

let counter = 0;
let names = [];
let processList = [];

names.push(
  'process',
  'svchost',
  'explorer',
  'chrome_tab_47',
  'definitely_not_a_virus',
  'coffee_brewer',
  'npm_install_forever',
  'node_modules_blackhole',
  'printer_spooler_of_doom',
  'windows_update_reminder',
  'clippy_resurrected',
  'spotify_ad_injector',
  'discord_ping_daemon',
  'antivirus_scanning_itself',
  'ram_eater',
  'cpu_heater',
  'fan_spinner_3000',
  'cookie_monster',
  'trash_compactor',
  'keyboard_crumb_detector',
  'existential_dread',
  'procrastinator',
  'tab_hoarder',
  'mystery_process',
  'bitcoin_miner_totally_legit',
  'cat_on_keyboard',
  'stack_overflow_copier',
  'semicolon_inspector',
  'bug_factory',
  'feature_not_a_bug',
  'zombie_process',
  'orphaned_child',
  'kernel_panic_attack',
  'blue_screen_painter',
  'its_always_dns',
  'regex_nightmare',
  'merge_conflict_generator',
  'infinite_loop_enjoyer',
  'null_pointer_hunter',
  'garbage_collector',
  'sleepy_thread',
  'deadlock_doctor',
  'race_condition_racer',
  'teams_notification_spam',
  'outlook_not_responding',
  'excel_macro_goblin',
  'java_updater',
  'adobe_helper_helper',
  'skynet_beta',
  'hamster_wheel_driver',
  'pizza_tracker',
  'meeting_could_be_email',
  'todo_fix_later',
  'final_final_v2',
  'rubber_duck_debugger',
  'sudo_make_me_a_sandwich',
  'hello_world',
  'is_it_friday_yet'
);


function generateName() {
  let result = '';
  result += names[Math.floor(Math.random() * names.length)];
  return result;
}

for (let i = 0; i < 10; i++){
  processList.push(new Process)
}

function dispatch() {
  let last = processList.length - 1;

  while (processList.length != 1) {
    let work = 200;
    console.log('remaining ', processList)
    while (work > 0) {
      processList[last].Workload = processList[last].Workload - work;
      console.log('this while loop')
      if (processList[last].Workload <= 0) {
        work += processList[last].Workload;
        console.log('workload', work);
        processList[last].Workload += processList[last].Workload;
      }
      if (processList[last].Workload = 0) {
        processList.pop();
      }
  }
    console.log('workload ', processList[last].Workload);
  }
}
dispatch();
console.log(processList);
