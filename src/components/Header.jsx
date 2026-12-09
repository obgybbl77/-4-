import {Typography, Button, Box} from '@mui/material';

// 배너 오른쪽 책꽂이 (폭, 높이, 색)
const SPINES = [
    [22, 120, '#ceb8e2'], [30, 148, '#874f99'], [18, 104, '#efe7f6'],
    [26, 136, '#b597d1'], [34, 92, '#5e3270'], [20, 126, '#ceb8e2'],
];

function Header({onCreate, onList, onTrash}){
    return(
        <Box sx={{ mb: 3 }}>
            {/* 커버 배너 */}
            <Box sx={{ position: 'relative', height: 200, borderRadius: '14px', overflow: 'hidden', bgcolor: '#1B3A5C' }}>
                <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 26, bgcolor: '#14304d' }} />

                {/* 가운데 흐린 책 */}
                <Box sx={{ position: 'absolute', left: '40%', bottom: 26, display: 'flex', alignItems: 'flex-end', gap: '6px', opacity: 0.55 }}>
                    {[[24, 84, '#874f99'], [18, 108, '#ceb8e2'], [28, 70, '#b597d1']].map(([w, h, c], i) => (
                        <Box key={i} sx={{ width: w, height: h, bgcolor: c, borderRadius: '3px 3px 0 0' }} />
                    ))}
                </Box>

                {/* 오른쪽 책꽂이 */}
                <Box sx={{ position: 'absolute', right: 48, bottom: 26, display: 'flex', alignItems: 'flex-end', gap: '6px' }}>
                    {SPINES.map(([w, h, c], i) => (
                        <Box key={i} sx={{ width: w, height: h, bgcolor: c, borderRadius: '3px 3px 0 0' }} />
                    ))}
                    {/* 기울어진 책 */}
                    <Box sx={{ width: 28, height: 110, bgcolor: '#f4eefa', borderRadius: '3px 3px 0 0', ml: '10px',
                        transform: 'rotate(-9deg)', transformOrigin: 'bottom left' }} />
                </Box>
            </Box>
            <Box sx={{ px: 4 }}>
                {/* 배너에 걸치는 아이콘 */}
                <Box onClick={onList} sx={{
                    width: 84, height: 84, mt: '-42px', position: 'relative', cursor: 'pointer',
                    bgcolor: 'white', borderRadius: '18px', boxShadow: '0 4px 16px rgba(27,58,92,0.14)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44,
                }}>
                    📚
                </Box>

                {/* 제목 + 등록 버튼 */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mt: 2 }}>
                    <Box>
                        <Typography variant='h4' onClick={onList} sx={{ fontWeight: 900, color: '#1B3A5C', cursor: 'pointer' }}>
                            도서 관리 시스템
                        </Typography>
                        <Typography sx={{ mt: 0.5, fontSize: 15, color: '#56657a' }}>
                            책을 등록하고 AI로 나만의 표지를 만들어 보세요.
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button onClick={onTrash} variant='outlined'
                                sx={{ height: 44, px: 2, borderRadius: '10px', borderColor: '#ceb8e2', color: '#5e3270', fontWeight: 700,
                                    '&:hover': { borderColor: '#874f99', bgcolor: '#f4eefa' } }}>
                            🗑 휴지통
                        </Button>
                        <Button onClick={onCreate} variant='contained'
                                sx={{ height: 44, px: 2.5, borderRadius: '10px', bgcolor: '#874f99', fontWeight: 700, boxShadow: 'none',
                                    '&:hover': { bgcolor: '#5e3270' } }}>
                            + 도서 등록
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default Header;