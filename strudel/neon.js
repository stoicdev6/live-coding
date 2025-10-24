/*
  @title Neon
  @by StoicDev
*/

let cpm = 30;

const lpf = slider(200,200,4000)
const lpf_vox = slider(2495.2,400,4000)

let arp = note("<[c4,eb4,g4]!2 [c4,f4,ab4] [d4,f4,ab4]>").sound("z_square")
.arp("0 [0,2] 1 [0,2]").cpm(cpm*2).gain(".4!2 1 .4!2 1 .4 1")
  .lpf(lpf).delay(".5")._punchcard()
let melody = note("c5 eb4 g4 c4 f5 ab5 f4 ab4")
  .sound("saw").lpf(lpf_vox)._punchcard()
    .cpm(cpm*2).gain(".4!2 1 .4!2 1 .4 1")
  .delay(".5")
let high_note = note("f6 f6 f6 [f6 eb6]").sound("gm_string_ensemble_2")
  .slow(2).lpf(lpf_vox).room("1").pan("<.5 1 .5 0>").delay(".5").gain(".6")._punchcard()
let bass = note("c2 f2 eb2 d2").slow(4).seg(16).sound("gm_lead_8_bass_lead")
  .gain(".4!2 1 .4!2 1 .4 1").decay(".1")._punchcard().compressor("-20:20:10:.002:.02").cpm(cpm)

let rhythm_drum = s("[< - hh cp hh>]*8").bank("tr909")
  .dec(.4).cpm(cpm)
let bass_drum_1 = s("bd").beat("0,7,10", 16).bank("tr909").dec(.4)
let bass_drum_2 = s("bd").beat("0,4,8,12", 16).bank("tr909")
  .dec(.4).compressor("-20:20:10:.002:.02")
let clap = s("cp").beat("4,12", 16).bank("tr909").dec(.4)

let drum_stack_1 = rhythm_drum.stack(
  bass_drum_1
)
let drum_stack_2 = rhythm_drum.delay("<.25 .25 .5 1>").gain(".4!2 1 .4!2 1 .4 1").stack(
  bass_drum_2
)
///////////////////////////////
///////////////////////////////
////////// SECTIONS ///////////
///////////////////////////////

let intro = arp
let section_1 = stack(
  arp,
  bass.lpf(slider(400,400,4000)),
  drum_stack_1
)
let section_2 = stack(
  arp,
  bass.lpf(slider(1000,400,4000)),
  drum_stack_2
)
let section_3 = stack(
  arp,
  bass.lpf(slider(200,400,4000)),
  bass_drum_1.lpf(lpf)
).room("<0 0 .5 1>")

let section_4 = stack(
  arp,
  melody,
  bass.lpf(slider(2000,400,4000)),
  drum_stack_2
)

let section_5 = stack(
  arp,
  melody.rev(),
  bass.lpf(slider(2000,400,4000)),
  drum_stack_2
)

let end = note("- - - - - - - -")

///////////////////////////////
///////////////////////////////
/////// SONG STRUCTURE ////////
///////////////////////////////
arrange (
  [8, intro],
  [8, intro.stack(clap,bass_drum_1)],
  [8, section_1],
  [16, section_2],
  [4, section_3],
  [24, section_4],
  [8, section_5.stack(high_note)],
  [8, section_5],
  [4, intro],
  [8, end],
);