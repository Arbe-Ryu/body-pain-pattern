"""Hit-region geometry for the body images (authored in a 576x1024 grid, exported in 720x1280 image px).
Front view: image-left = body RIGHT. Back view: image-left = body LEFT.
Region ids are the KB region ids (kb/spec/regions.yaml). Geometry is a test-version approximation (anatomist review TODO)."""
S = 1.25
W = 576

def E(cx, cy, rx, ry): return {"t": "e", "cx": cx, "cy": cy, "rx": rx, "ry": ry}
def R(x1, y1, x2, y2): return {"t": "p", "pts": [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]}
def P(*pts): return {"t": "p", "pts": [list(p) for p in pts]}

def mirror(shape):
    s = dict(shape)
    if s["t"] == "e": s["cx"] = W - s["cx"]
    else: s["pts"] = [[W - x, y] for x, y in s["pts"]]
    return s

def scale(shape):
    s = dict(shape)
    if s["t"] == "e":
        for k in ("cx", "cy", "rx", "ry"): s[k] = round(s[k] * S, 1)
    else: s["pts"] = [[round(x * S, 1), round(y * S, 1)] for x, y in s["pts"]]
    return s

def pair(rid, shape_imgleft, view, out):
    # shape authored on image-left side
    left_side = "R" if view == "front" else "L"
    right_side = "L" if view == "front" else "R"
    out.append({"id": rid, "side": left_side, "shape": shape_imgleft})
    out.append({"id": rid, "side": right_side, "shape": mirror(shape_imgleft)})

def limbs(sex, view, out):
    f = sex == "female"
    # arms
    pair("shoulder", E(186 if not f else 196, 218, 26, 24), view, out)
    if not f:
        pair("upper_arm", P((162, 238), (200, 246), (180, 345), (138, 335)), view, out)
        pair("elbow", E(150, 357, 20, 18), view, out)
        pair("forearm", P((132, 374), (168, 378), (134, 470), (106, 462)), view, out)
        pair("wrist_hand", E(106, 522, 36, 56), view, out)
    else:
        pair("upper_arm", P((178, 240), (210, 248), (192, 350), (155, 340)), view, out)
        pair("elbow", E(164, 362, 19, 18), view, out)
        pair("forearm", P((146, 378), (180, 382), (140, 474), (112, 466)), view, out)
        pair("wrist_hand", E(108, 528, 36, 54), view, out)
    # legs
    thigh_top = 580 if not f else 556
    if view == "front":
        pair("hip", E(200 if not f else 192, 498, 13, 30), view, out)
    else:
        pair("hip", E(200 if not f else 192, 470, 14, 30), view, out)
    pair("thigh", R(196 if not f else 190, thigh_top, 282, 655), view, out)
    pair("knee", E(234, 690, 30, 30), view, out)
    pair("lower_leg_calf", R(204, 722, 266, 885), view, out)
    pair("ankle", E(230, 905, 22, 16), view, out)
    if view == "front":
        pair("foot_forefoot_toes", E(218, 950, 32, 22), view, out)
    else:
        pair("foot_heel_plantar", E(222, 945, 28, 20), view, out)

def front(sex):
    f = sex == "female"
    out = []
    M = lambda rid, sh: out.append({"id": rid, "side": "M", "shape": sh})
    # head / face
    M("head_vertex", E(288, 45, 30, 13))
    M("head_frontal", E(288, 82, 34, 18))
    pair("head_temporal", E(254, 98, 9, 16), "front", out)
    pair("ear", E(240, 116, 8, 16), "front", out)
    pair("face_periorbital", E(269, 113, 13, 8), "front", out)
    pair("face_maxillary", E(266, 133, 11, 9), "front", out)
    pair("face_jaw", E(264, 150, 11, 8), "front", out)
    M("throat", E(288, 172, 11, 8))
    pair("neck_anterior", E(268, 180, 9, 12), "front", out)
    # thorax
    top = 214
    M("chest_retrosternal", R(272, top, 304, 312))
    pair("chest_right", R(208 if not f else 214, top, 272, 300), "front", out)
    pair("chest_lateral", R(196 if not f else 206, 262, 214 if not f else 222, 345), "front", out)
    # abdomen 9 regions; columns x: 214-262-314-362, rows y: 322-372-428-500
    xl, xm1, xm2, xr = (216, 262, 314, 360) if not f else (220, 264, 312, 356)
    r1, r2, r3, r4 = (322, 372, 428, 498) if not f else (338, 384, 432, 495)
    cells = [("abd9_right_hypochondriac", "abd9_epigastric", "abd9_left_hypochondriac", r1, r2),
             ("abd9_right_lumbar", "abd9_umbilical", "abd9_left_lumbar", r2, r3),
             ("abd9_right_iliac", "abd9_hypogastric", "abd9_left_iliac", r3, r4)]
    for a, b, c, y1, y2 in cells:
        out.append({"id": a, "side": "R", "shape": R(xl, y1, xm1, y2)})
        out.append({"id": b, "side": "M", "shape": R(xm1, y1, xm2, y2)})
        out.append({"id": c, "side": "L", "shape": R(xm2, y1, xr, y2)})
    pair("groin", P((222, r4 - 4), (262, r4 + 6), (272, r4 + 34), (232, r4 + 30)), "front", out)
    if not f:
        M("scrotum_testis", E(288, 525, 16, 17))
    limbs(sex, "front", out)
    return out

def back(sex):
    f = sex == "female"
    out = []
    M = lambda rid, sh: out.append({"id": rid, "side": "M", "shape": sh})
    M("head_vertex", E(288, 45, 30, 13))
    M("head_occipital", E(288, 102, 34, 30))
    pair("ear", E(240, 116, 8, 16), "back", out)
    M("neck_posterior", R(262, 140, 314, 196))
    M("chest_upper_back", R(222 if not f else 226, 214, 354 if not f else 350, 322))
    pair("chest_lateral", R(198 if not f else 206, 255, 222 if not f else 226, 330), "back", out)
    # back view: image-left = body LEFT, so flank on image-left is abd9_left_lumbar
    out.append({"id": "abd9_left_lumbar", "side": "L", "shape": R(206 if not f else 212, 336, 238, 420)})
    out.append({"id": "abd9_right_lumbar", "side": "R", "shape": R(338, 336, 370 if not f else 364, 420)})
    M("back_lumbar", R(238, 322, 338, 425))
    M("back_sacral_buttock", R(212 if not f else 200, 425, 364 if not f else 376, 536))
    M("perineum_saddle", E(288, 556, 12, 14))
    limbs(sex, "back", out)
    # posterior thigh radiating path (sciatic) — overlaps thigh on back view, user chooses in picker
    pair("leg_posterior_radiating", R(226, 600 if not f else 590, 262, 870), "back", out)
    return out

def build():
    res = {}
    for sex in ("male", "female"):
        for view, fn in (("front", front), ("back", back)):
            res[f"{sex}-{view}"] = [{**r, "shape": scale(r["shape"])} for r in fn(sex)]
    return res

# regions that are not point-locatable: offered as chips
EXTRA = ["abd_diffuse", "head_global", "trunk_dermatomal", "leg_posterior_radiating"]
