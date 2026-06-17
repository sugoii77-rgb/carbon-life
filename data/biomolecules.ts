export interface Biomolecule {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  details: string;
  carbonBonds: string[];
  color: string;
  svgPath: string;
}

export const biomolecules: Biomolecule[] = [
  {
    id: "fatty-acids",
    title: "지방산 (오메가-3 / 오메가-6)",
    subtitle: "탄소 사슬 지질",
    category: "지방산 계열 지질",
    description:
      "긴 탄소 사슬에 이중결합이 포함된 불포화 지방산. 오메가-3(α-리놀렌산, DHA, EPA)와 오메가-6(리놀레산)은 세포막 구성 성분이며 염증 조절 신호 분자의 재료다.",
    details:
      "⚠️ 오메가-3/6는 지방산 계열이며 콜레스테롤과는 다른 종류의 지질이다. 공통점은 둘 다 탄소 골격 기반이라는 것.",
    carbonBonds: ["C-C 긴 사슬", "C=C 이중결합", "C-H 결합", "C-O 결합 (카복실기)"],
    color: "#10b981",
    svgPath: "fatty-acid",
  },
  {
    id: "cholesterol",
    title: "콜레스테롤",
    subtitle: "스테롤 계열 지질",
    category: "스테로이드 지질",
    description:
      "탄소 고리 4개(스테로이드 골격)로 구성된 지질. 세포막의 유동성을 조절하고, 스테로이드 호르몬(코르티솔, 성호르몬)과 담즙산의 전구체다.",
    details:
      "콜레스테롤은 무조건 나쁜 물질이 아니라 생명에 필수적이다. 스테롤 고리는 지방산의 직선 사슬과 완전히 다른 탄소 고리 구조다.",
    carbonBonds: ["C-C 고리 4개 융합", "C-H 결합", "C=C 이중결합 (일부)", "C-O-H (히드록실)"],
    color: "#f59e0b",
    svgPath: "cholesterol",
  },
  {
    id: "benzene",
    title: "벤젠고리 / 방향족 고리",
    subtitle: "탄소 6각 공명 구조",
    category: "방향족 탄소 골격",
    description:
      "6개의 탄소가 육각형 고리를 이루며 공명 구조로 안정화된 분자. 페닐알라닌, 티로신, 트립토판 같은 방향족 아미노산, 호르몬, 색소, 약물 구조에 자주 등장한다.",
    details:
      "고리 구조의 안정성 덕분에 생체 내에서 특이한 전자 특성을 가지며, 단백질의 입체 구조와 수용체-리간드 결합에도 중요하다.",
    carbonBonds: ["C=C 공명 이중결합", "C-H 결합", "C-C 고리"],
    color: "#8b5cf6",
    svgPath: "benzene",
  },
  {
    id: "amino-acid",
    title: "아미노산",
    subtitle: "단백질의 기본 블록",
    category: "아미노산",
    description:
      "중심 탄소(α-탄소)에 아미노기(-NH₂), 카복실기(-COOH), 수소, 곁가지 R기가 정확히 4방향으로 붙은 구조. 탄소의 4가 결합성이 가장 잘 드러나는 분자다.",
    details:
      "자연에 존재하는 단백질 합성에 쓰이는 아미노산은 20종. 각각 R기가 달라지며 단백질의 다양한 기능이 생긴다.",
    carbonBonds: ["C-NH₂ (아미노기)", "C-COOH (카복실기)", "C-H", "C-R (곁가지)"],
    color: "#06b6d4",
    svgPath: "amino-acid",
  },
  {
    id: "protein",
    title: "단백질 / 효소",
    subtitle: "접힌 아미노산 사슬",
    category: "단백질",
    description:
      "아미노산들이 펩타이드 결합(-CO-NH-)으로 이어진 폴리펩타이드 사슬이 3D로 접혀서 생긴 구조체. 효소, 근육(미오신/액틴), 피부(콜라겐), 항체, 수용체 등 생명의 거의 모든 기능을 담당한다.",
    details:
      "단백질이 특정 기능을 하는 이유는 탄소 골격의 유연성 덕분에 정확한 3D 형태로 접힐 수 있기 때문이다.",
    carbonBonds: ["C-N 펩타이드 결합", "C-C α 탄소 사슬", "C=O (카보닐)", "C-H"],
    color: "#ec4899",
    svgPath: "protein",
  },
];
