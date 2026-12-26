// Google Drive file IDs catalogued from the research repository
// Folder: INVESTIGACION MANUEL 2025 (1REOWH0cnxm5KeHLqJTQDDuaGargEM65N)

export const DRIVE_FOLDER_ROOT = '1REOWH0cnxm5KeHLqJTQDDuaGargEM65N';

export const DRIVE_FOLDERS = {
  workInProgress: '1x557Mdnq_moaetzYL2qEmixWNBB_jvQq',
  textSupports: '11Vi5CQ2_edDNuZhHn8R0QToxTHHQN1i-',
  videosCCC: '1u2sGAZ0eq7F_ds9amNUGkHuax4ztzYBN',
  magazineReading: '1eF6jXiXygWeo3OTSI3nS2a5pFU893l0r',
  videos: '1W32X0ROEcO64vkvZ6mjElDdDN8khUxNL',
  photos: '1ABV5BzVEmi6z1LosnOWNvb2Sp__P9qPg',
  interviews: '1RsCHg_Loiw-dMI7rPSu-qouiW1nlF8-t',
};

export const DRIVE_DOCUMENTS = {
  // Research documents
  mainResearch2026: '1LieSJC9h_D4cWB7AkZzd5JnxEJHbFHl8YfoXN1i-X6A',
  research2025: '1y86covM_PN9jQCMgD__9rsQHSQX2nuRazHQqNl7Vj8s',
  classJazzI_II: '1psBsyMRmYCHf-eHtp6Hwi2h-a5JI6FgIaS219bt7J4U',
  textSupports: '1hAtTA47WVFc1XAZsrcAp2f5rJ6rIX9yed5qP6tFRiGk',
  researchQuestion: '1caTWyXTJ_AUzpsruNejo6l88XvS4BCXtmR_h8Wvh9yA',
  newQuestions: '1INVdnNAD7qVblY75Fp_wzK6ZVBeHWt1es2Onv7ecvqI',
  cronogramaCCC: '1rJ2memIFNHx26JkCFRKWcad6_IhBATEaS-qO36EOYbQ',
  
  // Interviews
  entrevistaGuterman: '1mPgl4FscemCsLDNIgd0JEos7sxzGnRsos2CgANZEf0s',
  entrevistaZangariPDF: '10tjoJOK_akn-VrxbDopnNPaUIEiyneoW',
  entrevistaRoatta: '1dZQmlHnYMqrxakEiK-FIhX53xK7XGmZQvPwY_hgTQVk',
  entrevistaValerio: '14FpJ75Xumr1g8dLHJF1_HNn4CSciMBzO',
  entrevistaCoelho: '1v8tC9noQFH18W-wjYRAFoXsXQMprlDLt',
  entrevistaRoxana: '1k8gfopExf1CYoQOH-bdrB_m4v10rgYjh',
  entrevistaSandraMirley: '1qlkZUHMDi3xUvyzdi_fBAGPlKh5px445',
  entrevistaSusanaMacri: '1nlhbdgaDgGGiLpDfSv63F2b5TEQrAOFt',
  entrevistaTechi: '1i24O2gH9-b5kp3RA9RqASyD94h-oPasB',
  entrevistaCompaneras: '1SAD-2LjNK53_iCve2nDWj1LmR-XOfeLGZ3ySWTr0kNE',
  entrevistaMirthVallejos: '1ODRpW2hwUJVPXHRbx-GcqwS5Z8s6l62cH9E4xKwjzm8',
};

export const DRIVE_PHOTOS = [
  '1KNPH7Gf8FRdxBH3e3bqWA8u4EFdIExk0',
  '1GJXTaX_K40p4zmLX8-XAsA_Ftsvbo4hf',
  '1epZyg4SFTxIX4iI-NdGh24mljccWz6sJ',
  '1ormvIO_fCf8iFoHr2sm0huC1CwH1TQ5a',
  '1kCI_kmLMX9TMagSe1V6jK960X_bjpxUT',
  '1JuxAZ94jE_pHQabw-2NChlMFyynAIi_c',
  '1_BxMNf5UWqkHe4qkgqGn8sGpflMcjiGh',
  '1eKrrv2ZNSz1nYDqSezb-3NiqD2pEGqqS',
  '1aSd6Au8SmZubSobkPpcS3Mb3LHQQ_cLr',
  '1ZBp0QxxKM5Fs14JPxZeRGJm2oZInhxtv',
  '1jkVeCX4Y5BklPLS14CgBdA6Oojg2EmQ2',
  '1qB47XnQqZmFtbZDRQxm5zhtMqwBNCK_O',
  '1R_VLUUt9BKVG-YqE8Ykm6p8Ifko5l9UO',
  '1WIxaZMU7iQjY-MReVY0VRFpm5ch_BnOf',
  '1aV9gOFjlo_-Vmo7xAcVvnfOpGg2w-6mC',
  '1gwy9Jbt00tD9cVHGuTbcSb_3ye81zcfy',
  '1cNMFIawo8X7EYUg7bgwv9lT327u8CPDl',
  '1tLoLyEMj2bRJT2b_l46vGVCMxqLIvJhe',
  '16hr6-Twm3vX8tBaAjmGqhemM5Imbon_2',
];

// Construct a Google Drive thumbnail URL for images
export function getDriveThumbnail(fileId: string, size = 400): string {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w${size}`;
}

// Construct a Google Drive view URL
export function getDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view`;
}

// Construct a Google Docs view URL
export function getDocsViewUrl(fileId: string): string {
  return `https://docs.google.com/document/d/${fileId}/view`;
}
