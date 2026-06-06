import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ASSETS_DIR = path.join(__dirname, '../public/assets');
const OUTPUT_FILE = path.join(__dirname, '../src/data/artworks.js');

const categories = [
  { key: 'all', label: '全部作品' },
  { key: 'space-architecture', label: '空间与建筑表现' },
  { key: 'design-composition', label: '设计基础与构成' },
  { key: 'fine-art-sketch', label: '传统绘画与造型' },
  { key: 'layout-digital', label: '版式与数码艺术' },
  { key: 'high-school', label: '早期与高中作品' }
];

// 1. Recursive list of all files
function getFilesRecursively(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      getFilesRecursively(filePath, fileList);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
        fileList.push(filePath);
      }
    }
  });
  return fileList;
}

// First, rename the files physically
const files = getFilesRecursively(ASSETS_DIR);

// Group sequential files
const highSchoolFiles = [];
const architectureSketches = [];
const handDrawnAbstracts = [];
const otherFiles = [];

files.forEach(filePath => {
  const filename = path.basename(filePath);
  const parentFolder = path.basename(path.dirname(filePath));
  
  if (filename.includes('homepage_hero')) return; // skip hero

  if (parentFolder === '高中时期部分作品') {
    highSchoolFiles.push(filePath);
  } else if (parentFolder === '建筑速写' && filename !== '流水别墅.jpg' && !filename.startsWith('建筑速写_流水别墅')) {
    architectureSketches.push(filePath);
  } else if (parentFolder === '手绘表现技法' && filename !== '手绘表现_家具设计速写.jpg' && filename !== '2.jpg' && filename !== '线条艺术.jpg' && !filename.startsWith('手绘表现_线条艺术') && !filename.startsWith('绘画-线条艺术')) {
    handDrawnAbstracts.push(filePath);
  } else {
    otherFiles.push(filePath);
  }
});

// Sort files
highSchoolFiles.sort((a, b) => path.basename(a).localeCompare(path.basename(b)));
architectureSketches.sort((a, b) => path.basename(a).localeCompare(path.basename(b), undefined, { numeric: true, sensitivity: 'base' }));
handDrawnAbstracts.sort((a, b) => path.basename(a).localeCompare(path.basename(b), undefined, { numeric: true, sensitivity: 'base' }));

const renameOperations = [];

// Handle high school files renaming
highSchoolFiles.forEach((oldPath, index) => {
  const ext = path.extname(oldPath);
  const indexStr = String(index + 1).padStart(2, '0');
  const newFilename = `高中作品_造型基础_${indexStr}${ext}`;
  const newPath = path.join(path.dirname(oldPath), newFilename);
  renameOperations.push({ oldPath, newPath });
});

// Handle architecture sketches renaming (01 to 22)
architectureSketches.forEach((oldPath, index) => {
  const ext = path.extname(oldPath);
  const indexStr = String(index + 1).padStart(2, '0');
  const newFilename = `建筑速写_${indexStr}${ext}`;
  const newPath = path.join(path.dirname(oldPath), newFilename);
  renameOperations.push({ oldPath, newPath });
});

// Handle hand-drawn abstracts renaming (01 to 18)
handDrawnAbstracts.forEach((oldPath, index) => {
  const ext = path.extname(oldPath);
  const indexStr = String(index + 1).padStart(2, '0');
  const newFilename = `手绘表现_${indexStr}${ext}`;
  const newPath = path.join(path.dirname(oldPath), newFilename);
  renameOperations.push({ oldPath, newPath });
});

// Handle other files renaming
otherFiles.forEach(oldPath => {
  const filename = path.basename(oldPath);
  const parentFolder = path.basename(path.dirname(oldPath));
  const ext = path.extname(oldPath);
  let newFilename = filename;

  if (parentFolder === '平面构成') {
    if (!filename.startsWith('平面构成_')) {
      newFilename = `平面构成_${filename}`;
    }
  } else if (parentFolder === '色彩构成') {
    if (!filename.startsWith('色彩构成_')) {
      newFilename = `色彩构成_${filename}`;
    }
  } else if (parentFolder === '建筑速写') {
    if (filename === '流水别墅.jpg') {
      newFilename = '建筑速写_流水别墅.jpg';
    }
  } else if (parentFolder === '手绘表现技法') {
    if (filename === '2.jpg') {
      newFilename = '手绘表现_家具设计速写.jpg';
    } else if (filename.startsWith('绘画-线条艺术_') || filename.startsWith('手绘表现_线条艺术_') || filename === '线条艺术.jpg') {
      newFilename = '线条艺术.jpg';
    }
  } else if (parentFolder === '素描与色彩') {
    if (filename.includes('20220918')) {
      newFilename = '素描与色彩_彩铅_杰瑞鼠.jpg';
    } else if (filename.includes('20221003')) {
      newFilename = '素描与色彩_速写_少女面容01.jpg';
    } else if (filename.includes('20221004')) {
      newFilename = '素描与色彩_速写_少女面容02.jpg';
    } else if (filename.includes('20230901')) {
      newFilename = '素描与色彩_钢笔画_骨骼与眼睛.jpg';
    } else if (filename.startsWith('绘画-线条艺术_')) {
      const num = filename.match(/\d+/)[0].padStart(2, '0');
      newFilename = `素描与色彩_线条艺术_${num}${ext}`;
    }
  } else if (parentFolder === '版式设计') {
    if (!filename.startsWith('版式设计_')) {
      const cleanName = filename.replace('_版式', '').replace(/_/g, ' ');
      newFilename = `版式设计_${cleanName}`;
    }
  } else if (parentFolder === 'assets') { // root files
    if (filename === '立体画.jpg') {
      newFilename = '设计基础_立体构成.jpg';
    } else if (filename === '图案基础.jpg') {
      newFilename = '设计基础_图案基础.jpg';
    } else if (filename === '装饰画.jpg') {
      newFilename = '设计基础_装饰画_青蛙与留声机.jpg';
    }
  }

  if (newFilename !== filename) {
    const newPath = path.join(path.dirname(oldPath), newFilename);
    renameOperations.push({ oldPath, newPath });
  }
});

// Perform physical renaming with EBUSY fallback
let successCount = 0;
renameOperations.forEach(op => {
  if (fs.existsSync(op.oldPath)) {
    if (op.oldPath === op.newPath) {
      successCount++;
      return;
    }
    // Delete existing target to prevent rename errors
    if (fs.existsSync(op.newPath)) {
      try {
        fs.unlinkSync(op.newPath);
      } catch (err) {
        console.warn(`Warning: Could not remove existing destination ${op.newPath}: ${err.message}`);
      }
    }
    
    try {
      fs.renameSync(op.oldPath, op.newPath);
      successCount++;
    } catch (e) {
      if (e.code === 'EBUSY' || e.code === 'EPERM') {
        // Fallback: Copy and then delete original
        try {
          fs.copyFileSync(op.oldPath, op.newPath);
          try {
            fs.unlinkSync(op.oldPath);
          } catch (delError) {
            console.warn(`[Copy-Delete Fallback] Copied file but could not delete original: ${op.oldPath}. Error: ${delError.message}`);
          }
          successCount++;
        } catch (copyError) {
          console.error(`Failed to rename or copy-fallback for ${op.oldPath} -> ${op.newPath}. Error: ${copyError.message}`);
        }
      } else {
        console.error(`Failed to rename ${op.oldPath} -> ${op.newPath}. Error: ${e.message}`);
      }
    }
  }
});

console.log(`Physically renamed/copied ${successCount}/${renameOperations.length} files.`);

// 3. Scan again to generate the works data
const finalFiles = getFilesRecursively(ASSETS_DIR);
const artworks = [];
let idCounter = 1;

finalFiles.forEach(filePath => {
  const relativePath = path.relative(path.join(__dirname, '../public'), filePath).replace(/\\/g, '/');
  const filename = path.basename(filePath);
  const parentFolder = path.basename(path.dirname(filePath));
  
  if (filename.includes('homepage_hero')) return; // skip hero

  let title = path.parse(filename).name;
  let categoryKey = 'other';
  let category = '其他作品';
  let medium = '综合介质';
  let dimensions = 'A4';
  let year = '2024';
  let description = '';

  // Determine category
  if (parentFolder === '建筑速写' || filename.startsWith('设计基础_立体构成') || filename.startsWith('建筑速写_')) {
    categoryKey = 'space-architecture';
    category = '空间与建筑表现';
  } else if (parentFolder === '平面构成' || parentFolder === '色彩构成' || filename.startsWith('设计基础_图案基础') || filename.startsWith('设计基础_装饰画') || filename.startsWith('平面构成_') || filename.startsWith('色彩构成_')) {
    categoryKey = 'design-composition';
    category = '设计基础与构成';
  } else if (parentFolder === '素描与色彩' || filename.startsWith('素描与色彩_') || ['oil_painting_landscape.png', 'sketch_charcoal_portrait.png', 'watercolor_botanical.png', 'abstract_acrylic_waves.png'].includes(filename)) {
    categoryKey = 'fine-art-sketch';
    category = '传统绘画与造型';
  } else if (parentFolder === '版式设计' || filename.startsWith('版式设计_') || filename === 'digital_concept_art_city.png') {
    categoryKey = 'layout-digital';
    category = '版式与数码艺术';
  } else if (parentFolder === '高中时期部分作品' || filename.startsWith('高中作品_')) {
    categoryKey = 'high-school';
    category = '早期与高中作品';
  } else if (parentFolder === '手绘表现技法' || filename.startsWith('手绘表现_')) {
    categoryKey = 'space-architecture';
    category = '空间与建筑表现';
  }

  // Parse years
  if (parentFolder === '平面构成' || filename.startsWith('平面构成_') || parentFolder === '素描与色彩' || filename.startsWith('素描与色彩_')) {
    year = '2022';
  } else if (parentFolder === '色彩构成' || filename.startsWith('色彩构成_') || parentFolder === '建筑速写' || filename.startsWith('建筑速写_')) {
    year = '2023';
  } else if (filename.startsWith('设计基础_') || ['立体构成', '图案基础', '装饰画'].some(k => filename.includes(k))) {
    year = '2023';
  } else if (parentFolder === '手绘表现技法' || filename.startsWith('手绘表现_') || filename === '线条艺术.jpg' || parentFolder === '版式设计' || filename.startsWith('版式设计_')) {
    year = '2024';
  } else if (parentFolder === '高中时期部分作品' || filename.startsWith('高中作品_')) {
    year = '2021';
  } else if (filename.includes('abstract_acrylic_waves') || filename.includes('digital_concept_art_city') || filename.includes('潮汐') || filename.includes('雨夜霓虹')) {
    year = '2025';
  } else {
    const yearMatch = filename.match(/202\d/);
    if (yearMatch) {
      year = yearMatch[0];
    } else {
      year = '2024';
    }
  }

  // Parse details based on cleaned filenames
  if (filename.startsWith('平面构成_')) {
    const cleanName = title.replace('平面构成_', '');
    title = `平面构成 · ${cleanName}`;
    medium = '卡纸、针管笔、绘图墨水';
    dimensions = '30 x 30 cm';
    description = `大二平面构成作业。探索点线面构成的视觉形式美感，重点研究“${cleanName}”的骨格律动与空间张力。`;
  } else if (filename.startsWith('色彩构成_')) {
    const cleanName = title.replace('色彩构成_', '');
    title = `色彩构成 · ${cleanName}`;
    medium = '水粉颜料、卡纸色卡';
    dimensions = '30 x 30 cm';
    description = `大二色彩构成作业。探索色彩要素的对比与调和，通过“${cleanName}”的配色方案表达特定的空间氛围或心理情绪。`;
  } else if (filename.startsWith('建筑速写_')) {
    if (filename.includes('流水别墅')) {
      title = '流水别墅表现 (Fallingwater)';
      medium = '针管笔速写、马克笔表现';
      dimensions = 'A3';
      description = '经典现代主义建筑赖特流水别墅的手绘写生表现，强调建筑体块与自然溪流山石的和谐统一。';
    } else {
      const match = title.match(/\d+/);
      const num = match ? match[0] : '';
      title = `建筑速写 · ${num}`;
      medium = '钢笔淡彩 / 秀丽笔速写';
      dimensions = 'A3';
      description = '户外写生练习，用流畅的线条勾勒出传统乡村民居的错落结构与自然风貌。';
    }
  } else if (filename.startsWith('手绘表现_') || filename === '线条艺术.jpg') {
    if (filename.includes('家具设计速写')) {
      title = '现代家具组合手绘';
      medium = '针管笔勾线、马克笔快速上色';
      dimensions = 'A3';
      description = '室内空间设计表现训练，快速手绘不同材质家具组合（沙发、单椅、边几）的三维透视和色彩光感。';
    } else if (/^手绘表现_\d+$/.test(title) || filename.includes('抽象表现_') || filename.includes('手绘表现_01-')) {
      const match = title.match(/(\d+)$/);
      const num = match ? match[0] : '';
      title = `手绘抽象技法练习 ${num}`;
      medium = '纸本针管笔 / 绘图笔';
      dimensions = 'A4';
      description = '手绘表现技法课练习。通过抽象几何体与点线面肌理，练习手绘线条控制力与构图均衡感。';
    } else if (filename.includes('线条艺术') || filename === '线条艺术.jpg') {
      title = '空间线条艺术';
      medium = '黑白线描、卡纸';
      dimensions = 'A4';
      description = '线条艺术表现，以高密度的规则线条流动营造出极简的三维空间曲面视错觉。';
    }
  } else if (filename.startsWith('素描与色彩_') || parentFolder === '素描与色彩') {
    if (filename.includes('彩铅_杰瑞鼠')) {
      title = '彩铅临摹 · 杰瑞鼠';
      medium = '素描纸、彩色铅笔';
      dimensions = '4K';
      description = '大一彩铅基础临摹练习，细腻刻画卡通经典角色杰瑞鼠的动态神情与色彩明暗渐变。';
    } else if (filename.includes('速写_少女面容01')) {
      title = '面容 · 少女肖像素描 (一)';
      medium = '素描纸、炭笔、纸擦笔';
      dimensions = '4K';
      description = '大一造型基础课肖像习作。通过写意排线和局部炭笔深入，展现人物神态中的伤感与细腻情感。';
    } else if (filename.includes('速写_少女面容02')) {
      title = '面容 · 少女肖像素描 (二)';
      medium = '素描纸、炭笔、纸笔';
      dimensions = '4K';
      description = '大一造型基础课肖像习作。着重于面部骨骼结构的精准把握与五官光影强对比的艺术化处理。';
    } else if (filename.includes('钢笔画_骨骼与眼睛')) {
      title = '超现实主义探索 · 骨骼与眼睛';
      medium = '卡纸、钢笔线描';
      dimensions = '4K';
      description = '大二超现实手绘插画练习。以树枝和骨骼搭建外框，聚焦中心逼真的眼睛，传达一种窥探与重生的视觉隐喻。';
    } else if (filename.includes('线条艺术_') || filename.startsWith('素描0')) {
      const match = title.match(/\d+/);
      const num = match ? match[0] : '';
      title = `素描线条艺术 ${num}`;
      medium = '铅笔 / 炭笔线条';
      dimensions = '4K';
      description = '造型基础线条训练，通过线条强弱、疏密排线，构建几何体的光影虚实与空间进深。';
    }
  } else if (filename.startsWith('版式设计_') || parentFolder === '版式设计') {
    const cleanName = title.replace('版式设计_', '');
    title = `版式设计 · ${cleanName}`;
    medium = '平面版式设计、数字合成 (Photoshop)';
    dimensions = 'A4';
    description = '大三版式设计课程作业。探讨网格系统与图文排版的黄金比例，涵盖时尚、艺术展、美妆拼贴等主题。';
  } else if (filename.startsWith('高中作品_') || parentFolder === '高中时期部分作品') {
    const match = title.match(/\d+/);
    const num = match ? match[0] : '';
    title = `高中画室造型基础 ${num}`;
    medium = '素描纸、铅笔 / 炭笔';
    dimensions = '4K';
    description = '高中美术高考集训期间的优秀素描/色彩静物习作，打下坚实的结构与光影写生基本功。';
  } else if (filename === '设计基础_立体构成.jpg') {
    title = '立体构成 · 多层卡纸切割';
    medium = '卡纸板、裁纸刀';
    dimensions = '30 x 30 cm';
    description = '大二设计基础课作业。通过几何形体在不同深度纸板上的镂空与贴合，研究三维空间光影叠加原理。';
  } else if (filename === '设计基础_图案基础.jpg') {
    title = '图案基础 · 连续性纹样';
    medium = '水粉颜料、绘图纸';
    dimensions = '30 x 30 cm';
    description = '大二装饰图案基础作业。绘制具有装饰美感的重复对称骨格图案，要求色彩过渡精准细腻。';
  } else if (filename === '设计基础_装饰画_青蛙与留声机.jpg') {
    title = '重彩装饰画 · 青蛙与留声机';
    medium = '水粉、纸本重彩';
    dimensions = 'A3';
    description = '大二装饰画作业。超现实意象组合，使用重彩水粉绘制听音乐的青蛙，呈现独特的平面装饰美感。';
  }

  // Pre-configured generated assets mapping
  if (filename === 'oil_painting_landscape.png') {
    title = '暮色山湖 (Misty Lake at Dusk)';
    medium = '布面油画 (Oil on Canvas)';
    dimensions = '60 x 80 cm';
    description = '大二时期风景写生作品。使用冷调的蓝色与灰色，表现山峦的虚实交界与水面的微光倒影。';
  } else if (filename === 'sketch_charcoal_portrait.png') {
    title = '面容 (The Expression of Charcoal)';
    medium = '素描纸、纸笔、炭笔 (Charcoal on Paper)';
    dimensions = 'A3 (29.7 x 42 cm)';
    description = '大一造型基础课习作。着重于面部结构的严谨刻画与木炭粗犷肌理的结合。';
  } else if (filename === 'digital_concept_art_city.png') {
    title = '雨夜霓虹 (Neon Rain)';
    medium = '数码插画 (Digital Painting - Photoshop)';
    dimensions = '4000 x 3000 px';
    description = '大三视觉传达尝试。概念设计作品，描绘了雨夜中充满未来科幻质感的都市街景。';
  } else if (filename === 'watercolor_botanical.png') {
    title = '草木私语 (Eucalyptus and Wildflowers)';
    medium = '阿诗手工水彩纸、温莎牛顿水彩 (Watercolor on Paper)';
    dimensions = '30 x 40 cm';
    description = '大三植物写生。这是一幅追求“留白”美学的植物插画，以低饱和度的灰绿与茶色为主调。';
  } else if (filename === 'architectural_sketch_interior.png') {
    title = '筑影空间 (Constructed Shadows)';
    medium = '绘图纸、针管笔、灰色系马克笔 (Ink and Marker on Paper)';
    dimensions = 'A4 (21 x 29.7 cm)';
    description = '环境设计专业课程作业。透视空间表现图，描绘了一个现代极简主义的清水混凝土室内。';
  } else if (filename === 'abstract_acrylic_waves.png') {
    title = '潮汐 (Stormy Tides)';
    medium = '木板丙烯、塑形膏、金属箔 (Acrylic and Mixed Media on Panel)';
    dimensions = '80 x 100 cm';
    description = '毕业创作实验性作品。一幅半抽象的丙烯混合介质画，使用塑形膏堆砌出厚重的肌理。';
  }

  artworks.push({
    id: String(idCounter++),
    title,
    category,
    categoryKey,
    image: `/${relativePath}`,
    year,
    medium,
    dimensions,
    description
  });
});

// Write data source
const personalInfo = {
  name: '崔金林',
  englishName: 'CUI JIN-LIN',
  alias: 'ARTNH',
  title: '空间设计师 / 环境设计探索者',
  university: '陕西理工大学艺术学院',
  major: '环境设计专业',
  bio: '致力于通过光影、材质与空间几何的重构，探索空间与人、自然之间的诗意对话。求学经历中完成了从传统美术造型到数字化空间设计与建筑表现的融合实践。',
  email: 'cui@artnh.cn',
  wechat: 'ArtNh_Cui',
  location: '中国 · 陕西',
  skills: [
    { name: '三维空间建模', details: 'SketchUp / 3ds Max / Rhinoceros', value: '90%' },
    { name: '渲染与光影表现', details: 'V-Ray / Lumion / Corona Renderer', value: '85%' },
    { name: '图像与数码插画', details: 'Photoshop / Procreate', value: '88%' },
    { name: '工程与规范制图', details: 'AutoCAD', value: '80%' }
  ],
  education: [
    {
      year: '2022 - 2026',
      school: '陕西理工大学艺术学院',
      major: '环境设计专业 (学士学位)',
      desc: '主修课程：室内设计、景观设计、手绘空间表现、建筑初步、中外建筑史。在学期间多次获得校级优秀作品展出。'
    }
  ],
  exhibitions: [
    {
      year: '2025',
      title: '《潮汐》— 毕业设计作品展',
      desc: '利用丙烯结合塑形膏探索自然流体形态的空间感受，获得毕业创作优秀作品提名。'
    },
    {
      year: '2024',
      title: '《筑影空间》— 环艺空间表现优秀作品联展',
      desc: '设计极简混凝土结构光影方案，以针管笔与马克笔呈现，获得一等奖并留校展出。'
    }
  ]
};

const outputContent = `// This file is auto-generated by scripts/generate-artworks.js
export const categories = ${JSON.stringify(categories, null, 2)};

export const artworks = ${JSON.stringify(artworks, null, 2)};

export const personalInfo = ${JSON.stringify(personalInfo, null, 2)};
`;

fs.writeFileSync(OUTPUT_FILE, outputContent, 'utf-8');
console.log(`Successfully renamed files and generated ${artworks.length} artworks into ${OUTPUT_FILE}`);
