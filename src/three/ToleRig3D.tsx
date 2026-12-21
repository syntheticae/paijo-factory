import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { ArmPose3D } from "./PaijoRig3D";
import { IcedCoffeeProp3D } from "./KafeEstetikAssets3D";
import { PiggyBankProp3D } from "./TerasBarbershopAssets3D";
import { ToteBelanjaProp3D } from "./TerasTokoKelontongAssets3D";
import { NeckPillowProp3D } from "./TerasBuburAyamAssets3D";
import { PowerBankProp3D } from "./TerasKonterPulsaAssets3D";
import { SayurBasketProp3D } from "./TerasPasarSayurAssets3D";
import { TagihanFolderProp3D } from "./BalaiDesaAssets3D";
import { HairSerumBagProp3D } from "./TerasSalonAssets3D";
import { OliBottleProp3D } from "./TerasBengkelAssets3D";
import { FoodBoxProp3D } from "./TerasWartegPasarAssets3D";
import { DocumentBagProp3D } from "./TerasFotokopiAssets3D";
import { RacketBagProp3D } from "./TerasTokoOlahragaAssets3D";
import { CakeBoxProp3D } from "./TerasTokoKueAssets3D";
import { ViralCupProp3D } from "./TerasKedaiViralAssets3D";
import { BoutiqueBagProp3D } from "./TerasButikAssets3D";
import { TravelToteProp3D } from "./TerasTravelAssets3D";
import { SkincarePouchProp3D } from "./TerasSkincareAssets3D";
import { LaptopSleeveProp3D } from "./TerasKafeKerjaAssets3D";
import { GadgetBoxBagProp3D } from "./TerasTokoGadgetAssets3D";
import { SpicyTakeawayBagProp3D } from "./TerasWarungPedasAssets3D";
import { LaundryBundleBagProp3D } from "./TerasLaundryMagerAssets3D";
import { KosanMoveInBoxProp3D } from "./TerasKosanEstetikAssets3D";
import { SembakoBagProp3D } from "./TerasKiosSembakoAssets3D";
import { PuffedSnackBagProp3D } from "./TerasAgenCamilanAssets3D";
import { CarWashKitProp3D } from "./TerasCuciMobilAssets3D";
import { SelfRewardBagProp3D } from "./TerasTokoKadoAssets3D";
import { FunRunKitProp3D } from "./TerasTokoLariAssets3D";
import { RhinoGuideBagProp3D } from "./TerasPosKonservasiAssets3D";
import { TechCheckBagProp3D } from "./TerasKonterCekDuluAssets3D";
import { CampaignSwagBagProp3D } from "./TerasPoskoLimaTahunanAssets3D";
import { PlannerBundleBagProp3D } from "./TerasTokoAgendaBaruAssets3D";
import { ParkingReceiptBagProp3D } from "./TerasAtmParkirAssets3D";
import { CashlessPouchProp3D } from "./TerasWarungQrisAssets3D";
import { FranchiseKitBagProp3D } from "./TerasBoothViralAssets3D";
import { SeminarKitBagProp3D } from "./TerasAulaSeminarAssets3D";
import { JobFolderBagProp3D } from "./TerasBursaKerjaAssets3D";
import { SplitBillDoggyBagProp3D } from "./TerasRestoPatunganAssets3D";
import { ReviewParcelBagProp3D } from "./TerasAgenUlasanAssets3D";
import { MagerDeliveryBagProp3D } from "./TerasWarungMagerAssets3D";
import { ConcertMerchBagProp3D } from "./TerasLoketKonserAssets3D";
import { GoldJewelryBagProp3D } from "./TerasTokoEmasAssets3D";
import { ResortToteProp3D } from "./TerasSaungWisataAssets3D";
import { MatchaCarrierProp3D } from "./TerasKedaiMatchaAssets3D";
import { CommuterBagProp3D } from "./TerasPosKomuterAssets3D";
import { PresentationBinderProp3D } from "./TerasBalaiRembugAssets3D";
import { PropertyBrochureBagProp3D } from "./TerasKlasterCicilAssets3D";
import { VehicleBrochureBagProp3D } from "./LivingSawahKaliEp63Assets3D";
import { PopcornCollectorBucketProp3D } from "./HalamanBioskopEp64Assets3D";
import { SkripsiDoomsdayBinderProp3D } from "./LayarTancapEp65Assets3D";
import { ReviewTicketBundleProp3D } from "./HalamanBalaiRapatEp66Assets3D";
import { AlarmClockProp3D } from "./TerasLaundryAssets3D";
import { GorenganBagProp3D } from "./TokoGorenganAssets3D";
import { BookStackProp3D } from "./TerasPerpusAssets3D";
import { KerupukPackProp3D } from "./KedaiBaksoAssets3D";
import { ParcelBoxProp3D } from "./LoketPaketAssets3D";
import { MedicineBagProp3D } from "./ApotekDesaAssets3D";
import { SouvenirBoxProp3D } from "./AngkringanMalamAssets3D";
import { HelmetProp3D } from "./HalteDesaAssets3D";
import { NotebookProp3D } from "./JembatanSungaiAssets3D";
import { ShoppingBagProp3D } from "./MinimarketAssets3D";
import { SelfieStickProp3D } from "./SawahSaungAssets3D";
import { TumblerGymProp3D } from "./TamanJoggingAssets3D";
import { BroomProp3D } from "./TerasMalamAssets3D";
import {
  getPhoneAlarmTexture,
  getPhoneBukuTexture,
  getPhoneCicilanTexture,
  getPhoneDietTexture,
  getPhoneDiskonTexture,
  getPhoneGejalaTexture,
  getPhoneGymTexture,
  getPhoneHealingTexture,
  getPhoneHoaksTexture,
  getPhoneMBankingTexture,
  getPhoneNabungTexture,
  getPhoneOngkirTexture,
  getPhoneBegadangTexture,
  getPhoneLanggananTexture,
  getPhoneNawarTexture,
  getPhonePolitikTexture,
  getPhoneSalonTexture,
  getPhoneBengkelTexture,
  getPhoneExposureTexture,
  getPhoneDeadlineTexture,
  getPhoneHobiTexture,
  getPhoneHargaTemenTexture,
  getPhoneAntreViralTexture,
  getPhoneKondanganTexture,
  getPhoneLiburanTexture,
  getPhoneSkincareTexture,
  getPhoneWfcTexture,
  getPhoneGadgetTexture,
  getPhonePedasTexture,
  getPhoneLaundryTexture,
  getPhoneKosanTexture,
  getPhoneDolarTexture,
  getPhoneShrinkflationTexture,
  getPhoneParkirTexture,
  getPhoneSelfRewardTexture,
  getPhoneFunRunTexture,
  getPhoneBadakTexture,
  getPhoneVideoAiTexture,
  getPhoneWakilTexture,
  getPhoneResolusiTexture,
  getPhoneParkirLiarTexture,
  getPhoneCashlessTexture,
  getPhoneUsahaFomoTexture,
  getPhoneKelasCuanTexture,
  getPhoneLokerSyaratTexture,
  getPhoneSplitBillTexture,
  getPhoneUlasanLimaTexture,
  getPhonePesanMagerTexture,
  getPhoneKonserHpTexture,
  getPhoneFomoEmasTexture,
  getPhoneSlowLivingTexture,
  getPhoneMatchaTexture,
  getPhoneKomuterTexture,
  getPhoneRapatTexture,
  getPhoneKprTexture,
  getPhoneGengsiRodaTexture,
  getPhoneDoomsdayTexture,
  getPhoneSkripsiDoomsdayTexture,
  getPhoneReviewDoomsdayTexture,
  getPhoneNongkrongTexture,
  getPhoneOtwTexture,
  getPhonePaketTexture,
  getPhonePaylaterTexture,
  getPhoneScreenTimeTexture,
  getPhoneUtangTexture,
} from "./paijoTextures";
import {
  HEAD_LANDMARKS,
  PixarBrow3D,
  PixarEye3D,
  PixarFootSandal3D,
  PixarHand3D,
  type PixarHandPose,
  PixarMouth3D,
  createHairLockGeometry,
  createSculptedEarGeometry,
  createSculptedHeadGeometry,
  createTaperedLimbGeometry,
  makeClothMaterial,
  makeSkinMaterial,
} from "./characterSculpt";
import {
  getPixarSkinTexture,
  getSkinMicroBumpTexture,
  getToleCanvasBagTexture,
  getToleCulottesPlaidTexture,
  getToleDenimShirtTexture,
  getTolePalmTeeTexture,
} from "./characterTextures";

export type ToleExpression3D =
  | "curious"
  | "happy"
  | "lecture"
  | "skeptical"
  | "shocked"
  | "awkward"
  | "defeated";

export type ToleRig3DProps = {
  frame: number;
  position?: [number, number, number];
  rotationY?: number;
  expression?: ToleExpression3D;
  mouthOpen?: number;
  mouthO?: number;
  mouthWide?: number;
  eyeLookX?: number;
  eyeLookY?: number;
  headYaw?: number;
  headPitch?: number;
  headRoll?: number;
  torsoLean?: number;
  walkPhase?: number;
  sitProgress?: number;
  leftArm?: ArmPose3D;
  rightArm?: ArmPose3D;
  leftHandPose?: PixarHandPose;
  rightHandPose?: PixarHandPose;
  holdingPhone?: boolean;
  phoneHand?: "left" | "right" | "chest";
  phoneFacingBack?: boolean;
  phoneScreenOn?: boolean;
  phoneScreenVariant?:
    | "cicilan"
    | "mbanking"
    | "paylater"
    | "healing"
    | "hoaks"
    | "diskon"
    | "screentime"
    | "gym"
    | "otw"
    | "utang"
    | "gejala"
    | "paket"
    | "nongkrong"
    | "diet"
    | "buku"
    | "alarm"
    | "nabung"
    | "ongkir"
    | "begadang"
    | "langganan"
    | "nawar"
    | "politik"
    | "salon"
    | "bengkel"
    | "exposure"
    | "deadline"
    | "hobi"
    | "hargatemen"
    | "antreviral"
    | "kondangan"
    | "liburan"
    | "skincare"
    | "wfc"
    | "gadget"
    | "pedas"
    | "laundry"
    | "kosan"
    | "dolar"
    | "shrinkflation"
    | "parkir"
    | "selfreward"
    | "funrun"
    | "badak"
    | "videoai"
    | "wakil"
    | "resolusi"
    | "parkirliar"
    | "cashless"
    | "usahafomo"
    | "kelascuan"
    | "lokersyarat"
    | "splitbill"
    | "ulasanlima"
    | "pesanmager"
    | "konserhp"
    | "fomoemas"
    | "slowliving"
    | "matcha"
    | "komuter"
    | "rapat"
    | "kpr"
    | "gengsiroda"
    | "doomsday"
    | "skripsidoomsday"
    | "reviewdoomsday";
  sweatProgress?: number;
  holdingBroom?: boolean;
  broomSweep?: number;
  holdingIcedCoffee?: boolean;
  holdingSelfieStick?: boolean;
  holdingShoppingBag?: boolean;
  holdingNotebook?: boolean;
  holdingGymBottle?: boolean;
  holdingHelmet?: boolean;
  holdingSouvenirBox?: boolean;
  holdingMedicineBag?: boolean;
  holdingParcelBox?: boolean;
  holdingKerupukPack?: boolean;
  holdingGorenganBag?: boolean;
  holdingBookStack?: boolean;
  holdingAlarmClock?: boolean;
  holdingPiggyBank?: boolean;
  holdingToteBelanja?: boolean;
  holdingNeckPillow?: boolean;
  holdingPowerBank?: boolean;
  holdingSayurBasket?: boolean;
  holdingTagihanFolder?: boolean;
  holdingHairSerumBag?: boolean;
  holdingOliBottle?: boolean;
  holdingFoodBox?: boolean;
  holdingDocumentBag?: boolean;
  holdingRacketBag?: boolean;
  holdingCakeBox?: boolean;
  holdingViralCup?: boolean;
  holdingBoutiqueBag?: boolean;
  holdingTravelTote?: boolean;
  holdingSkincarePouch?: boolean;
  holdingLaptopSleeve?: boolean;
  holdingGadgetBoxBag?: boolean;
  holdingSpicyTakeawayBag?: boolean;
  holdingLaundryBundleBag?: boolean;
  holdingKosanMoveInBox?: boolean;
  holdingSembakoBag?: boolean;
  holdingPuffedSnackBag?: boolean;
  holdingCarWashKit?: boolean;
  holdingSelfRewardBag?: boolean;
  holdingFunRunKit?: boolean;
  holdingRhinoGuideBag?: boolean;
  holdingTechCheckBag?: boolean;
  holdingCampaignSwagBag?: boolean;
  holdingPlannerBundleBag?: boolean;
  holdingParkingReceiptBag?: boolean;
  holdingCashlessPouch?: boolean;
  holdingFranchiseKitBag?: boolean;
  holdingSeminarKitBag?: boolean;
  holdingJobFolderBag?: boolean;
  holdingSplitBillBag?: boolean;
  holdingReviewParcelBag?: boolean;
  holdingMagerDeliveryBag?: boolean;
  holdingConcertMerchBag?: boolean;
  holdingGoldJewelryBag?: boolean;
  holdingResortTote?: boolean;
  holdingMatchaCarrier?: boolean;
  holdingCommuterBag?: boolean;
  holdingPresentationBinder?: boolean;
  holdingPropertyBrochureBag?: boolean;
  holdingVehicleBrochureBag?: boolean;
  holdingPopcornCollectorBucket?: boolean;
  holdingSkripsiDoomsdayBinder?: boolean;
  holdingReviewTicketBundle?: boolean;
};

const TOLE_SKIN_HEX = "#f2be98";
const TOLE_HAIR_HEX = "#1e1a18";
const HEAD_SCALE = 0.172;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** 3D Triple-Camera Flagship Smartphone prop (kept exact dimensions for MacroPhoneStage3D). */
export const PhoneProp3D: React.FC<{
  facingBack?: boolean;
  screenOn?: boolean;
  scale?: number;
  screenVariant?:
    | "cicilan"
    | "mbanking"
    | "paylater"
    | "healing"
    | "hoaks"
    | "diskon"
    | "screentime"
    | "gym"
    | "otw"
    | "utang"
    | "gejala"
    | "paket"
    | "nongkrong"
    | "diet"
    | "buku"
    | "alarm"
    | "nabung"
    | "ongkir"
    | "begadang"
    | "langganan"
    | "nawar"
    | "politik"
    | "salon"
    | "bengkel"
    | "exposure"
    | "deadline"
    | "hobi"
    | "hargatemen"
    | "antreviral"
    | "kondangan"
    | "liburan"
    | "skincare"
    | "wfc"
    | "gadget"
    | "pedas"
    | "laundry"
    | "kosan"
    | "dolar"
    | "shrinkflation"
    | "parkir"
    | "selfreward"
    | "funrun"
    | "badak"
    | "videoai"
    | "wakil"
    | "resolusi"
    | "parkirliar"
    | "cashless"
    | "usahafomo"
    | "kelascuan"
    | "lokersyarat"
    | "splitbill"
    | "ulasanlima"
    | "pesanmager"
    | "konserhp"
    | "fomoemas"
    | "slowliving"
    | "matcha"
    | "komuter"
    | "rapat"
    | "kpr"
    | "gengsiroda"
    | "doomsday"
    | "skripsidoomsday"
    | "reviewdoomsday";
}> = ({ facingBack = true, screenOn = false, scale = 1, screenVariant = "cicilan" }) => {
  const screenTex = useMemo(
    () =>
      screenVariant === "mbanking"
        ? getPhoneMBankingTexture(screenOn)
        : screenVariant === "paylater"
        ? getPhonePaylaterTexture(screenOn)
        : screenVariant === "healing"
        ? getPhoneHealingTexture(screenOn)
        : screenVariant === "hoaks"
        ? getPhoneHoaksTexture(screenOn)
        : screenVariant === "diskon"
        ? getPhoneDiskonTexture(screenOn)
        : screenVariant === "screentime"
        ? getPhoneScreenTimeTexture(screenOn)
        : screenVariant === "gym"
        ? getPhoneGymTexture(screenOn)
        : screenVariant === "otw"
        ? getPhoneOtwTexture(screenOn)
        : screenVariant === "utang"
        ? getPhoneUtangTexture(screenOn)
        : screenVariant === "gejala"
        ? getPhoneGejalaTexture(screenOn)
        : screenVariant === "paket"
        ? getPhonePaketTexture(screenOn)
        : screenVariant === "nongkrong"
        ? getPhoneNongkrongTexture(screenOn)
        : screenVariant === "diet"
        ? getPhoneDietTexture(screenOn)
        : screenVariant === "buku"
        ? getPhoneBukuTexture(screenOn)
        : screenVariant === "alarm"
        ? getPhoneAlarmTexture(screenOn)
        : screenVariant === "nabung"
        ? getPhoneNabungTexture(screenOn)
        : screenVariant === "ongkir"
        ? getPhoneOngkirTexture(screenOn)
        : screenVariant === "begadang"
        ? getPhoneBegadangTexture(screenOn)
        : screenVariant === "langganan"
        ? getPhoneLanggananTexture(screenOn)
        : screenVariant === "nawar"
        ? getPhoneNawarTexture(screenOn)
        : screenVariant === "politik"
        ? getPhonePolitikTexture(screenOn)
        : screenVariant === "salon"
        ? getPhoneSalonTexture(screenOn)
        : screenVariant === "bengkel"
        ? getPhoneBengkelTexture(screenOn)
        : screenVariant === "exposure"
        ? getPhoneExposureTexture(screenOn)
        : screenVariant === "deadline"
        ? getPhoneDeadlineTexture(screenOn)
        : screenVariant === "hobi"
        ? getPhoneHobiTexture(screenOn)
        : screenVariant === "hargatemen"
        ? getPhoneHargaTemenTexture(screenOn)
        : screenVariant === "antreviral"
        ? getPhoneAntreViralTexture(screenOn)
        : screenVariant === "kondangan"
        ? getPhoneKondanganTexture(screenOn)
        : screenVariant === "liburan"
        ? getPhoneLiburanTexture(screenOn)
        : screenVariant === "skincare"
        ? getPhoneSkincareTexture(screenOn)
        : screenVariant === "wfc"
        ? getPhoneWfcTexture(screenOn)
        : screenVariant === "gadget"
        ? getPhoneGadgetTexture(screenOn)
        : screenVariant === "pedas"
        ? getPhonePedasTexture(screenOn)
        : screenVariant === "laundry"
        ? getPhoneLaundryTexture(screenOn)
        : screenVariant === "kosan"
        ? getPhoneKosanTexture(screenOn)
        : screenVariant === "dolar"
        ? getPhoneDolarTexture(screenOn)
        : screenVariant === "shrinkflation"
        ? getPhoneShrinkflationTexture(screenOn)
        : screenVariant === "parkir"
        ? getPhoneParkirTexture(screenOn)
        : screenVariant === "selfreward"
        ? getPhoneSelfRewardTexture(screenOn)
        : screenVariant === "funrun"
        ? getPhoneFunRunTexture(screenOn)
        : screenVariant === "badak"
        ? getPhoneBadakTexture(screenOn)
        : screenVariant === "videoai"
        ? getPhoneVideoAiTexture(screenOn)
        : screenVariant === "wakil"
        ? getPhoneWakilTexture(screenOn)
        : screenVariant === "resolusi"
        ? getPhoneResolusiTexture(screenOn)
        : screenVariant === "parkirliar"
        ? getPhoneParkirLiarTexture(screenOn)
        : screenVariant === "cashless"
        ? getPhoneCashlessTexture(screenOn)
        : screenVariant === "usahafomo"
        ? getPhoneUsahaFomoTexture(screenOn)
        : screenVariant === "kelascuan"
        ? getPhoneKelasCuanTexture(screenOn)
        : screenVariant === "lokersyarat"
        ? getPhoneLokerSyaratTexture(screenOn)
        : screenVariant === "splitbill"
        ? getPhoneSplitBillTexture(screenOn)
        : screenVariant === "ulasanlima"
        ? getPhoneUlasanLimaTexture(screenOn)
        : screenVariant === "pesanmager"
        ? getPhonePesanMagerTexture(screenOn)
        : screenVariant === "konserhp"
        ? getPhoneKonserHpTexture(screenOn)
        : screenVariant === "fomoemas"
        ? getPhoneFomoEmasTexture(screenOn)
        : screenVariant === "slowliving"
        ? getPhoneSlowLivingTexture(screenOn)
        : screenVariant === "matcha"
        ? getPhoneMatchaTexture(screenOn)
        : screenVariant === "komuter"
        ? getPhoneKomuterTexture(screenOn)
        : screenVariant === "rapat"
        ? getPhoneRapatTexture(screenOn)
        : screenVariant === "kpr"
        ? getPhoneKprTexture(screenOn)
        : screenVariant === "gengsiroda"
        ? getPhoneGengsiRodaTexture(screenOn)
        : screenVariant === "doomsday"
        ? getPhoneDoomsdayTexture(screenOn)
        : screenVariant === "skripsidoomsday"
        ? getPhoneSkripsiDoomsdayTexture(screenOn)
        : screenVariant === "reviewdoomsday"
        ? getPhoneReviewDoomsdayTexture(screenOn)
        : getPhoneCicilanTexture(screenOn),
    [screenOn, screenVariant]
  );
  const bodyGeo = useMemo(
    () => new RoundedBoxGeometry(0.092, 0.185, 0.012, 3, 0.010),
    []
  );
  const bumpGeo = useMemo(
    () => new RoundedBoxGeometry(0.038, 0.042, 0.005, 2, 0.006),
    []
  );

  return (
    <group scale={scale} rotation={[0, facingBack ? 0 : Math.PI, 0]}>
      <mesh geometry={bodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#232832"
          roughness={0.28}
          metalness={0.62}
          clearcoat={0.45}
          clearcoatRoughness={0.22}
        />
      </mesh>
      <group position={[-0.020, 0.062, 0.008]}>
        <mesh geometry={bumpGeo}>
          <meshPhysicalMaterial
            color="#141820"
            roughness={0.22}
            metalness={0.68}
            clearcoat={0.5}
          />
        </mesh>
        {[
          [-0.008, 0.010],
          [-0.008, -0.010],
          [0.010, 0.0],
        ].map(([lx, ly], idx) => (
          <group key={idx} position={[lx, ly, 0.003]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0082, 0.0082, 0.0035, 16]} />
              <meshStandardMaterial color="#3b4252" roughness={0.25} metalness={0.85} />
            </mesh>
            <mesh position={[0, 0, 0.0012]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0062, 0.0062, 0.0028, 14]} />
              <meshPhysicalMaterial
                color="#060911"
                roughness={0.08}
                metalness={0.4}
                clearcoat={1.0}
              />
            </mesh>
          </group>
        ))}
        <mesh position={[0.010, 0.012, 0.003]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.0028, 0.0028, 0.0018, 10]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.3} />
        </mesh>
      </group>
      <mesh position={[0, 0, -0.007]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.082, 0.172]} />
        <meshStandardMaterial
          map={screenTex}
          emissiveMap={screenTex}
          emissive="#ffffff"
          emissiveIntensity={screenOn ? 0.62 : 0.05}
          roughness={0.78}
        />
      </mesh>
    </group>
  );
};

// ============================================================================
// Module-level cached procedural Pixar geometries for Tole (zero per-frame alloc)
// ============================================================================

function teeProfileAt(t: number): { rx: number; rz: number; zShift: number } {
  // t in [0..1] from y = -0.028 (untucked hem over culottes) to y = 0.390 (crew neckline)
  const pts: Array<[number, number, number, number]> = [
    [0.0, 0.123, 0.096, 0.001],
    [0.05, 0.128, 0.102, 0.002],
    [0.20, 0.122, 0.097, 0.002],
    [0.38, 0.119, 0.096, 0.003],
    [0.62, 0.127, 0.104, 0.006],
    [0.82, 0.132, 0.099, 0.004],
    [0.91, 0.112, 0.084, 0.002],
    [0.97, 0.072, 0.062, 0.001],
    [1.0, 0.056, 0.052, 0.0],
  ];
  for (let i = 0; i < pts.length - 1; i++) {
    const [t0, rx0, rz0, z0] = pts[i];
    const [t1, rx1, rz1, z1] = pts[i + 1];
    if (t <= t1 || i === pts.length - 2) {
      const f = clamp((t - t0) / Math.max(1e-5, t1 - t0), 0, 1);
      const sm = f * f * (3 - 2 * f);
      return {
        rx: lerp(rx0, rx1, sm),
        rz: lerp(rz0, rz1, sm),
        zShift: lerp(z0, z1, sm),
      };
    }
  }
  return { rx: 0.056, rz: 0.052, zShift: 0 };
}

/** Slim vintage cream tee body draping casually OVER the culottes waist, palm print centered at +Z. */
function createTeeTorsoGeometry(): THREE.BufferGeometry {
  const yMin = -0.048;
  const yMax = 0.390;
  const ny = 26;
  const nu = 40;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= ny; r++) {
    const t = r / ny;
    const y = lerp(yMin, yMax, t);
    // Keep torso profile curve & palm graphic height anchored cleanly on upper chest
    const profT = clamp((y - -0.028) / (0.390 - -0.028), 0, 1);
    const { rx, rz, zShift } = teeProfileAt(profT);
    // Smooth generous cotton hem fullness below y=0.035 covering culottes pelvis & hip domes with >=8mm clearance
    const hemT = smoothstep(0.035, -0.048, y);
    const rxHem = rx + hemT * 0.016;
    const rzHem = rz + hemT * 0.014;
    const vTex = clamp(0.065 + profT * 0.765, 0.01, 0.99);

    for (let c = 0; c <= nu; c++) {
      const u = c / nu;
      const phi = (u - 0.5) * Math.PI * 2;
      const x = rxHem * Math.sin(phi);
      const z = rzHem * Math.cos(phi) + zShift;
      positions.push(x, y, z);
      const uTex = clamp(0.5 + (u - 0.5) * 1.18, 0.01, 0.99);
      uvs.push(uTex, vTex);
    }
  }

  const stride = nu + 1;
  for (let r = 0; r < ny; r++) {
    for (let c = 0; c < nu; c++) {
      const v00 = r * stride + c;
      const v01 = v00 + 1;
      const v10 = v00 + stride;
      const v11 = v10 + 1;
      indices.push(v00, v01, v11);
      indices.push(v00, v11, v10);
    }
  }

  // Close bottom hem underside cleanly so no hollow gap if viewed from below
  const botCenterIdx = positions.length / 3;
  positions.push(0, yMin + 0.004, 0.001);
  uvs.push(0.5, 0.02);
  for (let c = 0; c < nu; c++) {
    indices.push(botCenterIdx, c + 1, c);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function evalDenimSurface(
  t: number,
  s: number,
  radialOffset: number,
  seated = false
): [number, number, number] {
  const yMin = -0.056;
  const yMax = 0.394;
  let y = lerp(yMin, yMax, t);
  const teeT = clamp((y - -0.028) / (0.390 - -0.028), 0, 1);
  const base = teeProfileAt(teeT);
  const teeHemT = smoothstep(0.035, -0.048, y);

  // Tighter front placket angle keeps chest palm print framed while preventing buttons from jutting out the side silhouette
  const openAngle =
    t > 0.85
      ? lerp(0.48, 0.38, (t - 0.85) / 0.15)
      : lerp(0.56, 0.48, t / 0.85);
  const phi = lerp(openAngle, Math.PI * 2 - openAngle, s);

  const drape = (1 - t) * 0.015;
  const ripple = Math.cos(phi * 5.0) * 0.0020 * (1 - t);
  const edgeProx = Math.exp(-Math.pow(Math.min(s, 1 - s) / 0.08, 2));
  const placketFlare = edgeProx * (0.005 + (1 - t) * 0.005);

  const seatLift = seated
    ? Math.max(0, 1 - t / 0.25) * smoothstep(-0.20, 0.55, Math.cos(phi))
    : 0;
  y += seatLift * 0.082;

  const clearance = 0.017 + drape + ripple + placketFlare + seatLift * 0.012;
  const shoulderBlend = t > 0.84 ? (t - 0.84) / 0.16 : 0;
  const rx = base.rx + teeHemT * 0.016 + clearance * (1 - 0.35 * shoulderBlend) + radialOffset;
  const rz = base.rz + teeHemT * 0.014 + clearance * (1 - 0.30 * shoulderBlend) + radialOffset;

  return [rx * Math.sin(phi), y, rz * Math.cos(phi) + base.zShift];
}

/**
 * Watertight thickened 3D open slate-blue denim overshirt shell (pure FrontSide outward normals,
 * >=17mm clearance from flared inner tee, with optional seated hem lift above thighs).
 */
function createOpenDenimOvershirtGeometry(seated = false): THREE.BufferGeometry {
  const ny = 22;
  const nu = 36;
  const thickness = 0.0085;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const evalShell = (t: number, s: number, outer: boolean): [number, number, number] =>
    evalDenimSurface(t, s, outer ? thickness : 0, seated);

  const stride = nu + 1;
  const gridVerts = (ny + 1) * stride;

  for (let r = 0; r <= ny; r++) {
    const t = r / ny;
    for (let c = 0; c <= nu; c++) {
      const s = c / nu;
      const [x, y, z] = evalShell(t, s, true);
      positions.push(x, y, z);
      uvs.push(s * 2.2, t * 1.4);
    }
  }
  for (let r = 0; r <= ny; r++) {
    const t = r / ny;
    for (let c = 0; c <= nu; c++) {
      const s = c / nu;
      const [x, y, z] = evalShell(t, s, false);
      positions.push(x, y, z);
      uvs.push(s * 2.2, t * 1.4);
    }
  }

  // Outer shell (outward normals)
  for (let r = 0; r < ny; r++) {
    for (let c = 0; c < nu; c++) {
      const v00 = r * stride + c;
      const v01 = v00 + 1;
      const v10 = v00 + stride;
      const v11 = v10 + 1;
      indices.push(v00, v01, v11);
      indices.push(v00, v11, v10);
    }
  }
  // Inner shell (inward normals)
  for (let r = 0; r < ny; r++) {
    for (let c = 0; c < nu; c++) {
      const v00 = gridVerts + r * stride + c;
      const v01 = v00 + 1;
      const v10 = v00 + stride;
      const v11 = v10 + 1;
      indices.push(v00, v11, v01);
      indices.push(v00, v10, v11);
    }
  }

  // Close all 4 seam rims into a solid manifold garment
  for (let r = 0; r < ny; r++) {
    const o0 = r * stride;
    const o1 = (r + 1) * stride;
    const i0 = gridVerts + o0;
    const i1 = gridVerts + o1;
    indices.push(o0, o1, i1);
    indices.push(o0, i1, i0);
  }
  for (let r = 0; r < ny; r++) {
    const o0 = r * stride + nu;
    const o1 = (r + 1) * stride + nu;
    const i0 = gridVerts + o0;
    const i1 = gridVerts + o1;
    indices.push(o0, i1, o1);
    indices.push(o0, i0, i1);
  }
  for (let c = 0; c < nu; c++) {
    const o0 = c;
    const o1 = c + 1;
    const i0 = gridVerts + o0;
    const i1 = gridVerts + o1;
    indices.push(o0, i1, o1);
    indices.push(o0, i0, i1);
  }
  for (let c = 0; c < nu; c++) {
    const o0 = ny * stride + c;
    const o1 = o0 + 1;
    const i0 = gridVerts + o0;
    const i1 = gridVerts + o1;
    indices.push(o0, o1, i1);
    indices.push(o0, i1, i0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Smoothly contoured 3D folded denim shirt collar lapel hugging down against the upper chest
 * shoulder slope (eliminates stiff triangular card flaps).
 */
function createContouredCollarLapelGeometry(side: -1 | 1): THREE.BufferGeometry {
  const nu = 10;
  const nv = 6;
  const thick = 0.0065;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const samplePt = (u: number, v: number, outer: boolean): [number, number, number] => {
    // u: 0 (neck side) -> 1 (outer pointed collar tip); v: 0 (collar crease fold) -> 1 (lower tip edge)
    const widthDrop = Math.sin(u * Math.PI * 0.82) * 0.050 + u * 0.012;
    const x = side * (0.042 + u * 0.056 + v * 0.008);
    // Curve softly down onto the front shoulder slope
    const y = 0.398 - v * widthDrop - u * u * 0.018;
    // Hug smoothly +3mm outside the upper denim chest panel
    const zCurve = 0.064 + (1 - u) * 0.010 + v * 0.038 - u * u * 0.018;
    const zOut = outer ? thick : 0;
    return [x, y + (outer ? thick * 0.45 : 0), zCurve + zOut];
  };

  const stride = nu + 1;
  const halfCount = (nv + 1) * stride;

  for (let j = 0; j <= nv; j++) {
    const v = j / nv;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu;
      const [x, y, z] = samplePt(u, v, true);
      positions.push(x, y, z);
      uvs.push(u * 0.5, v * 0.5);
    }
  }
  for (let j = 0; j <= nv; j++) {
    const v = j / nv;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu;
      const [x, y, z] = samplePt(u, v, false);
      positions.push(x, y, z);
      uvs.push(u * 0.5, v * 0.5);
    }
  }

  const pushQuad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (flip) {
      indices.push(a, c, b, a, d, c);
    } else {
      indices.push(a, b, c, a, c, d);
    }
  };

  // For side=+1: +u is +X, +v is -Y => (du x dv) = (+X) x (-Y) = -Z, so flip for outward +Z!
  // For side=-1: +u is -X, +v is -Y => (du x dv) = (-X) x (-Y) = +Z, no flip!
  const flipOuter = side > 0;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const o00 = j * stride + i;
      const o01 = o00 + 1;
      const o10 = o00 + stride;
      const o11 = o10 + 1;
      pushQuad(o00, o01, o11, o10, flipOuter);

      const n00 = halfCount + o00;
      const n01 = n00 + 1;
      const n10 = n00 + stride;
      const n11 = n10 + 1;
      pushQuad(n00, n01, n11, n10, !flipOuter);
    }
  }

  // Close perimeter rims cleanly
  for (let i = 0; i < nu; i++) {
    const topO0 = i;
    const topO1 = i + 1;
    pushQuad(topO0, topO1, halfCount + topO1, halfCount + topO0, !flipOuter);
    const botO0 = nv * stride + i;
    const botO1 = botO0 + 1;
    pushQuad(botO0, botO1, halfCount + botO1, halfCount + botO0, flipOuter);
  }
  for (let j = 0; j < nv; j++) {
    const inO0 = j * stride;
    const inO1 = (j + 1) * stride;
    pushQuad(inO0, inO1, halfCount + inO1, halfCount + inO0, flipOuter);
    const outO0 = j * stride + nu;
    const outO1 = (j + 1) * stride + nu;
    pushQuad(outO0, outO1, halfCount + outO1, halfCount + outO0, !flipOuter);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Curved back collar stand wrapping smoothly around the back & sides of Tole's neck. */
function createBackCollarBandGeometry(): THREE.BufferGeometry {
  const pts: [number, number, number][] = [];
  const rads: number[] = [];
  const steps = 13;
  for (let i = 0; i < steps; i++) {
    const u = i / (steps - 1);
    const phi = lerp(0.52, Math.PI * 2 - 0.52, u);
    pts.push([
      0.068 * Math.sin(phi),
      0.400 + Math.sin(u * Math.PI) * 0.011,
      0.062 * Math.cos(phi) - 0.004,
    ]);
    rads.push(0.0145 + Math.sin(u * Math.PI) * 0.005);
  }
  return createHairLockGeometry(pts, rads, 0.52);
}

/**
 * Seamless single-piece outward-normal short denim sleeve with natural sloping Pixar shoulder
 * (zero football-pad bulge!) -> relaxed boxy mid-sleeve -> rolled cuff -> inner return.
 * Outer wall runs STRICTLY BOTTOM-TO-TOP (increasing y) for 100% outward normals.
 */
function createDenimSleeveGeometry(): THREE.BufferGeometry {
  const pts = [
    // Inner cuff return going downward (dy < 0 => inward normals facing arm)
    new THREE.Vector2(0.043, -0.105),
    new THREE.Vector2(0.049, -0.148),
    // Bottom cuff bevel lip going outward
    new THREE.Vector2(0.055, -0.155),
    // Outer sleeve wall going STRICTLY BOTTOM-TO-TOP (dy > 0 => outward normals!)
    new THREE.Vector2(0.060, -0.149),
    new THREE.Vector2(0.062, -0.135), // rolled cuff ridge
    new THREE.Vector2(0.058, -0.126), // cuff stitch tuck
    new THREE.Vector2(0.055, -0.066),
    new THREE.Vector2(0.050, -0.018),
    // Sleek, gently sloping natural deltoid shoulder taper (merges seamlessly into denim yoke!)
    new THREE.Vector2(0.043, 0.006),
    new THREE.Vector2(0.033, 0.022),
    new THREE.Vector2(0.019, 0.032),
    new THREE.Vector2(0.001, 0.036),
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.scale(0.98, 1.0, 0.96);
  // Normalize UV tiling so diagonal denim twill matches the torso overshirt seamlessly
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * 1.15, uv.getY(i) * 0.85);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Continuous flat-ribbon CLOSED crossbody olive messenger strap hugging strictly along the
 * torso chest -> cleanly OVER the right denim collar lapel -> shoulder crest -> back -> rear satchel D-rings.
 * Preserves the clean +X lapel routing while clearing the -X arm corridor cleanly.
 */
function createFlatClosedStrapGeometry(): THREE.BufferGeometry {
  const rawPts: [number, number, number][] = [
    [-0.204, 0.058, -0.132], // outer left D-ring of rear satchel
    [-0.168, 0.078, -0.052], // side wrap proud of flared denim hem yet inside -X hanging arm
    [-0.156, 0.106, 0.058], // front-left side diagonal cleanly outside denim
    [-0.120, 0.148, 0.128], // front-left denim panel crossover
    [-0.062, 0.202, 0.138], // diagonal across lower-left chest
    [0.004, 0.264, 0.132], // diagonal across center chest (snug over cream tee)
    [0.066, 0.328, 0.126], // cleanly OVER right denim lapel lower tip (zero poke-through!)
    [0.080, 0.366, 0.105], // cleanly OVER mid collar lapel (+10mm clearance)
    [0.088, 0.394, 0.052], // arching smoothly over top collar fold
    [0.086, 0.388, -0.028], // crest of right shoulder (flush on denim yoke)
    [0.076, 0.340, -0.110], // upper-right back cleanly proud of shoulder blade
    [0.012, 0.256, -0.144], // mid-back center (zero denim back clipping)
    [-0.032, 0.168, -0.154], // lower-left back descending straight toward inner D-ring
    [-0.052, 0.058, -0.168], // locked cleanly into inner right D-ring of rear satchel
  ];

  const curve = new THREE.CatmullRomCurve3(
    rawPts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true,
    "centripetal",
    0.5
  );

  const steps = 84;
  const ringSegs = 12;
  const halfWidth = 0.0155;
  const halfThick = 0.0040;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let k = 0; k <= steps; k++) {
    const t = k / steps;
    const p = curve.getPointAt(t % 1);
    const tangent = curve.getTangentAt(t % 1).normalize();

    // Compute exact outward torso normal (radial XZ on chest/back/lapel, +Y upward strictly across shoulder crest)
    const radial = new THREE.Vector3(p.x, 0, p.z);
    if (radial.lengthSq() < 1e-6) radial.set(0, 0, 1);
    radial.normalize();
    const shoulderWeight =
      smoothstep(0.365, 0.390, p.y) * smoothstep(0.095, 0.035, Math.abs(p.z));
    const shoulderUp = new THREE.Vector3(0.22, 0.97, 0.04).normalize();
    const outRef = radial.lerp(shoulderUp, shoulderWeight).normalize();

    // Project outward normal strictly orthogonal to strap tangent
    const normal = outRef.clone().addScaledVector(tangent, -outRef.dot(tangent));
    if (normal.lengthSq() < 1e-6) normal.set(0, 0, 1);
    normal.normalize();
    const widthAxis = new THREE.Vector3().crossVectors(tangent, normal).normalize();

    for (let j = 0; j <= ringSegs; j++) {
      const u = j / ringSegs;
      const phi = u * Math.PI * 2;
      // Soft rounded-rectangle strap cross-section (flat against body, crisp webbing edges)
      const cs = Math.cos(phi);
      const sn = Math.sin(phi);
      const wOff = Math.sign(cs) * Math.pow(Math.abs(cs), 0.72) * halfWidth;
      const nOff = Math.sign(sn) * Math.pow(Math.abs(sn), 0.72) * halfThick;

      positions.push(
        p.x + widthAxis.x * wOff + normal.x * nOff,
        p.y + widthAxis.y * wOff + normal.y * nOff,
        p.z + widthAxis.z * wOff + normal.z * nOff
      );
      uvs.push(u, t * 8.0);
    }
  }

  const stride = ringSegs + 1;
  for (let k = 0; k < steps; k++) {
    const r0 = k * stride;
    const r1 = (k + 1) * stride;
    for (let j = 0; j < ringSegs; j++) {
      const v00 = r0 + j;
      const v01 = v00 + 1;
      const v10 = r1 + j;
      const v11 = v10 + 1;
      // Outward winding: (+tangent) x (+d_phi) = +outward
      indices.push(v00, v10, v01);
      indices.push(v01, v10, v11);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Cohesive sculpted Pixar wavy hair base mass in unit-head space:
 * wraps seamlessly across the entire hairline, crown, temples, and nape with soft wavy puffs
 * (ZERO bare skin gaps between strands!) while keeping the face, brows & big ears 100% clear!
 */
function createSculptedHairBaseGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1.0, 56, 42);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i);
    const ny = pos.getY(i);
    const nz = pos.getZ(i);
    const absX = Math.abs(nx);

    // Natural wavy Pixar hairline height on front (+Z) dipping cleanly down temples & behind ears
    const partNotch = Math.exp(-Math.pow((nx - 0.24) / 0.22, 2)) * 0.11;
    const templeDip = smoothstep(0.45, 0.92, absX) * 0.24;
    const frontHairlineY = 0.56 + partNotch - templeDip;

    // Back hairline tapers smoothly down to nape at y ~ -0.56
    const backNapeY = -0.56 + smoothstep(0.35, 0.90, absX) * 0.22;

    // Blend hairline smoothly from front (+Z) to back (-Z)
    const frontFactor = smoothstep(-0.22, 0.35, nz);
    const minHairY = lerp(backNapeY, frontHairlineY, frontFactor);

    // Mask: 1 inside hair volume, 0 on exposed face / chin / neck
    const inHair = smoothstep(minHairY - 0.08, minHairY + 0.10, ny);

    // Carve clean cutouts around the big visible Pixar ears at [±0.94, -0.045, -0.04]
    const earDist = Math.hypot((absX - 0.95) / 0.28, (ny + 0.045) / 0.34, (nz + 0.04) / 0.32);
    const earClear = smoothstep(0.68, 1.25, earDist);

    const hairMask = inHair * earClear;

    // Sculpted wavy hair volume fullness (fluffy crown & upper sides, soft tapered nape)
    const crownLift = smoothstep(0.30, 0.96, ny) * 0.14;
    const sideFluff = smoothstep(0.45, 0.95, absX) * smoothstep(-0.05, 0.72, ny) * 0.10;
    const backFluff = smoothstep(0.15, 0.95, -nz) * smoothstep(-0.48, 0.65, ny) * 0.11;
    const waves =
      (Math.sin(nx * 6.5 + nz * 4.2) * 0.022 +
        Math.cos(ny * 7.2 - nx * 5.0) * 0.018) *
      hairMask;

    // Tuck non-hair face zone cleanly inside the skull (r=0.72) so it never pokes through face/neck
    const rScale = lerp(0.72, 1.045 + crownLift + sideFluff + backFluff + waves, hairMask);

    const x = nx * 0.97 * rScale;
    const y = ny * 1.03 * rScale + hairMask * 0.035;
    const z = nz * 0.99 * rScale - hairMask * 0.018;
    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Glossy 3D teardrop anime/Pixar sweat drop geometry. */
function createSweatDropGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const segs = 16;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const y = lerp(-0.024, 0.028, t);
    const r = Math.sin(Math.pow(1 - t, 0.62) * Math.PI) * 0.0145 * (1 - 0.35 * t);
    pts.push(new THREE.Vector2(Math.max(0.0004, r), y));
  }
  const geo = new THREE.LatheGeometry(pts, 18);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 28 broad, flat-feathered, overlapping Pixar curl ribbons emerging organically from the
 * sculpted wavy hair base mass — matching Tole's plush tousled silhouette in tole.png!
 */
type HairLockSpec = {
  pts: [number, number, number][];
  rads: number[];
  flat: number;
};

const TOLE_HAIR_LOCK_SPECS: HairLockSpec[] = [
  // === A. BROAD SWOOPING FOREHEAD BANGS (7 ribbons — cohesive feathered wave above brows) ===
  {
    pts: [
      [0.24, 1.08, 0.28],
      [0.00, 1.04, 0.66],
      [-0.28, 0.88, 0.88],
      [-0.56, 0.68, 0.90],
      [-0.74, 0.64, 0.78],
    ],
    rads: [0.22, 0.23, 0.20, 0.13, 0.045],
    flat: 0.42,
  },
  {
    pts: [
      [0.14, 0.98, 0.50],
      [-0.12, 0.86, 0.82],
      [-0.36, 0.66, 0.93],
      [-0.56, 0.57, 0.86],
      [-0.68, 0.62, 0.74],
    ],
    rads: [0.19, 0.20, 0.17, 0.10, 0.038],
    flat: 0.40,
  },
  {
    pts: [
      [0.06, 1.02, 0.48],
      [-0.08, 0.86, 0.84],
      [-0.06, 0.64, 0.96],
      [0.06, 0.58, 0.94],
      [0.14, 0.64, 0.88],
    ],
    rads: [0.18, 0.18, 0.14, 0.085, 0.034],
    flat: 0.42,
  },
  {
    pts: [
      [0.26, 1.06, 0.34],
      [0.46, 0.96, 0.66],
      [0.68, 0.78, 0.78],
      [0.86, 0.62, 0.66],
      [0.96, 0.68, 0.50],
    ],
    rads: [0.21, 0.22, 0.18, 0.12, 0.044],
    flat: 0.42,
  },
  {
    pts: [
      [0.30, 0.98, 0.52],
      [0.40, 0.80, 0.82],
      [0.40, 0.61, 0.92],
      [0.54, 0.57, 0.86],
      [0.64, 0.63, 0.76],
    ],
    rads: [0.17, 0.17, 0.13, 0.08, 0.034],
    flat: 0.40,
  },
  {
    pts: [
      [-0.22, 1.12, 0.22],
      [-0.50, 1.08, 0.52],
      [-0.80, 0.90, 0.62],
      [-1.00, 0.76, 0.46],
      [-1.08, 0.84, 0.34],
    ],
    rads: [0.22, 0.23, 0.19, 0.12, 0.046],
    flat: 0.44,
  },
  {
    pts: [
      [0.28, 1.12, 0.20],
      [0.58, 1.06, 0.44],
      [0.86, 0.88, 0.50],
      [1.04, 0.74, 0.34],
      [1.12, 0.82, 0.20],
    ],
    rads: [0.22, 0.22, 0.18, 0.12, 0.045],
    flat: 0.44,
  },

  // === B. PLUSH TOUSLED CROWN WAVES & SIGNATURE PLAYFUL TOP FLIPS (7 ribbons) ===
  {
    pts: [
      [-0.12, 1.08, -0.22],
      [0.00, 1.24, 0.06],
      [0.20, 1.30, 0.28],
      [0.42, 1.24, 0.40],
      [0.54, 1.32, 0.42],
    ],
    rads: [0.24, 0.24, 0.19, 0.12, 0.044],
    flat: 0.44,
  },
  {
    pts: [
      [0.10, 1.08, -0.24],
      [-0.24, 1.24, -0.02],
      [-0.56, 1.20, 0.18],
      [-0.82, 1.06, 0.24],
      [-0.96, 1.14, 0.20],
    ],
    rads: [0.24, 0.24, 0.20, 0.125, 0.046],
    flat: 0.44,
  },
  {
    pts: [
      [0.02, 1.06, -0.46],
      [-0.14, 1.24, -0.22],
      [-0.08, 1.29, 0.06],
      [0.12, 1.20, 0.28],
    ],
    rads: [0.23, 0.24, 0.19, 0.08],
    flat: 0.46,
  },
  {
    pts: [
      [0.14, 1.08, -0.18],
      [0.46, 1.22, -0.02],
      [0.76, 1.12, 0.10],
      [0.98, 0.96, 0.12],
      [1.10, 1.04, 0.06],
    ],
    rads: [0.23, 0.23, 0.19, 0.12, 0.044],
    flat: 0.44,
  },
  {
    pts: [
      [-0.16, 1.06, -0.44],
      [0.20, 1.20, -0.42],
      [0.58, 1.10, -0.32],
      [0.86, 0.90, -0.22],
      [1.00, 0.96, -0.30],
    ],
    rads: [0.24, 0.24, 0.19, 0.12, 0.045],
    flat: 0.45,
  },
  {
    pts: [
      [0.16, 1.06, -0.46],
      [-0.22, 1.20, -0.44],
      [-0.60, 1.08, -0.34],
      [-0.88, 0.88, -0.22],
      [-1.00, 0.94, -0.30],
    ],
    rads: [0.24, 0.24, 0.19, 0.12, 0.045],
    flat: 0.45,
  },
  {
    pts: [
      [0.0, 1.02, -0.58],
      [0.06, 1.20, -0.66],
      [-0.04, 1.22, -0.86],
      [-0.14, 1.12, -1.02],
    ],
    rads: [0.21, 0.20, 0.14, 0.046],
    flat: 0.44,
  },

  // === C. EAR-FRAMING TEMPLE WAVES & SOFT SIDEBURNS (6 ribbons) ===
  {
    pts: [
      [-0.66, 0.86, 0.28],
      [-0.94, 0.66, 0.38],
      [-1.12, 0.42, 0.30],
      [-1.14, 0.26, 0.16],
      [-1.06, 0.32, 0.06],
    ],
    rads: [0.20, 0.20, 0.16, 0.10, 0.042],
    flat: 0.42,
  },
  {
    pts: [
      [-0.72, 0.78, -0.20],
      [-1.00, 0.52, -0.26],
      [-1.12, 0.22, -0.32],
      [-1.08, -0.06, -0.40],
      [-1.12, -0.18, -0.48],
    ],
    rads: [0.21, 0.20, 0.16, 0.10, 0.042],
    flat: 0.44,
  },
  {
    pts: [
      [-0.84, 0.40, 0.34],
      [-0.93, 0.18, 0.28],
      [-0.91, -0.02, 0.22],
      [-0.86, -0.16, 0.20],
    ],
    rads: [0.11, 0.095, 0.065, 0.028],
    flat: 0.40,
  },
  {
    pts: [
      [0.66, 0.86, 0.28],
      [0.94, 0.66, 0.38],
      [1.12, 0.42, 0.30],
      [1.14, 0.26, 0.16],
      [1.06, 0.32, 0.06],
    ],
    rads: [0.20, 0.20, 0.16, 0.10, 0.042],
    flat: 0.42,
  },
  {
    pts: [
      [0.72, 0.78, -0.20],
      [1.00, 0.52, -0.26],
      [1.12, 0.22, -0.32],
      [1.08, -0.06, -0.40],
      [1.12, -0.18, -0.48],
    ],
    rads: [0.21, 0.20, 0.16, 0.10, 0.042],
    flat: 0.44,
  },
  {
    pts: [
      [0.84, 0.40, 0.34],
      [0.93, 0.18, 0.28],
      [0.91, -0.02, 0.22],
      [0.86, -0.16, 0.20],
    ],
    rads: [0.11, 0.095, 0.065, 0.028],
    flat: 0.40,
  },

  // === D. COHESIVE BACK WAVES & FEATHERED NAPE WISPS (8 ribbons — tole.png back view) ===
  {
    pts: [
      [0.02, 0.92, -0.68],
      [-0.08, 0.60, -1.00],
      [0.04, 0.20, -1.12],
      [-0.06, -0.18, -1.06],
      [-0.14, -0.38, -1.08],
    ],
    rads: [0.24, 0.25, 0.22, 0.13, 0.046],
    flat: 0.44,
  },
  {
    pts: [
      [-0.36, 0.88, -0.64],
      [-0.56, 0.56, -0.92],
      [-0.60, 0.16, -1.02],
      [-0.50, -0.22, -0.96],
      [-0.62, -0.40, -1.00],
    ],
    rads: [0.24, 0.24, 0.20, 0.125, 0.045],
    flat: 0.44,
  },
  {
    pts: [
      [0.36, 0.88, -0.64],
      [0.56, 0.56, -0.92],
      [0.60, 0.16, -1.02],
      [0.50, -0.22, -0.96],
      [0.62, -0.40, -1.00],
    ],
    rads: [0.24, 0.24, 0.20, 0.125, 0.045],
    flat: 0.44,
  },
  {
    pts: [
      [-0.68, 0.62, -0.56],
      [-0.88, 0.30, -0.74],
      [-0.90, -0.06, -0.80],
      [-0.78, -0.36, -0.74],
      [-0.86, -0.48, -0.78],
    ],
    rads: [0.22, 0.21, 0.17, 0.11, 0.042],
    flat: 0.44,
  },
  {
    pts: [
      [0.68, 0.62, -0.56],
      [0.88, 0.30, -0.74],
      [0.90, -0.06, -0.80],
      [0.78, -0.36, -0.74],
      [0.86, -0.48, -0.78],
    ],
    rads: [0.22, 0.21, 0.17, 0.11, 0.042],
    flat: 0.44,
  },
  {
    pts: [
      [-0.22, 0.04, -0.96],
      [-0.28, -0.30, -0.96],
      [-0.22, -0.56, -0.84],
      [-0.32, -0.70, -0.84],
    ],
    rads: [0.19, 0.16, 0.10, 0.036],
    flat: 0.42,
  },
  {
    pts: [
      [0.22, 0.04, -0.96],
      [0.28, -0.30, -0.96],
      [0.22, -0.56, -0.84],
      [0.32, -0.70, -0.84],
    ],
    rads: [0.19, 0.16, 0.10, 0.036],
    flat: 0.42,
  },
  {
    pts: [
      [0.0, 0.0, -0.98],
      [0.02, -0.34, -0.96],
      [-0.03, -0.60, -0.82],
      [0.02, -0.74, -0.80],
    ],
    rads: [0.19, 0.15, 0.095, 0.034],
    flat: 0.42,
  },
];

type ToleGeoCache = {
  head: THREE.BufferGeometry;
  earLeft: THREE.BufferGeometry;
  earRight: THREE.BufferGeometry;
  hairBase: THREE.BufferGeometry;
  hairLocks: THREE.BufferGeometry[];
  teeTorso: THREE.BufferGeometry;
  denimShirt: THREE.BufferGeometry;
  denimShirtSeated: THREE.BufferGeometry;
  collarBand: THREE.BufferGeometry;
  collarLeft: THREE.BufferGeometry;
  collarRight: THREE.BufferGeometry;
  chestPocket: THREE.BufferGeometry;
  neck: THREE.BufferGeometry;
  upperArm: THREE.BufferGeometry;
  forearm: THREE.BufferGeometry;
  denimSleeve: THREE.BufferGeometry;
  pelvis: THREE.BufferGeometry;
  culotteThigh: THREE.BufferGeometry;
  culotteLower: THREE.BufferGeometry;
  culotteKnee: THREE.BufferGeometry;
  calfLimb: THREE.BufferGeometry;
  bagBody: THREE.BufferGeometry;
  bagFlap: THREE.BufferGeometry;
  bagStrap: THREE.BufferGeometry;
  sweatDrop: THREE.BufferGeometry;
};

let cachedToleGeos: ToleGeoCache | null = null;

function getToleGeos(): ToleGeoCache {
  if (cachedToleGeos) return cachedToleGeos;

  // Wide airy culotte upper thigh (STRICTLY BOTTOM-TO-TOP for 100% outward normals!)
  const culotteThigh = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.074, -0.305), // knee (bottom)
      new THREE.Vector2(0.072, -0.200),
      new THREE.Vector2(0.069, -0.090),
      new THREE.Vector2(0.065, 0.015), // slim hip entry
      new THREE.Vector2(0.048, 0.035),
    ],
    28
  );
  culotteThigh.scale(0.95, 1.0, 1.05);
  // Uniform plaid UV scaling matching lower culotte & knee bridge
  const uvThigh = culotteThigh.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uvThigh.count; i++) {
    uvThigh.setXY(i, uvThigh.getX(i) * 1.15, uvThigh.getY(i) * 0.95);
  }
  uvThigh.needsUpdate = true;
  culotteThigh.computeVertexNormals();

  // Wide airy 3/4 cropped culotte lower calf (inner return downward -> outer flared wall STRICTLY UPWARD!)
  const culotteLower = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.066, -0.125), // inner trouser wall (dy < 0 => inward normals!)
      new THREE.Vector2(0.072, -0.172),
      new THREE.Vector2(0.080, -0.180), // rolled hem bottom edge
      new THREE.Vector2(0.086, -0.172), // outer rolled cuff (dy > 0 => OUTWARD normals!)
      new THREE.Vector2(0.088, -0.158),
      new THREE.Vector2(0.084, -0.146),
      new THREE.Vector2(0.080, -0.072),
      new THREE.Vector2(0.074, 0.014), // seamless flush match with culotteThigh bottom radius!
    ],
    28
  );
  culotteLower.scale(0.95, 1.0, 1.05);
  const uvLow = culotteLower.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uvLow.count; i++) {
    uvLow.setXY(i, uvLow.getX(i) * 1.15, uvLow.getY(i) * 0.62);
  }
  uvLow.needsUpdate = true;
  culotteLower.computeVertexNormals();

  // Seamless UV-matched knee bridge dome (exact same radius 0.074 as thigh/lower cuff -> zero bulge!)
  const culotteKnee = new THREE.SphereGeometry(0.074, 24, 18);
  culotteKnee.scale(0.95, 0.94, 1.05);
  const uvKnee = culotteKnee.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uvKnee.count; i++) {
    uvKnee.setXY(i, uvKnee.getX(i) * 1.15, uvKnee.getY(i) * 0.45);
  }
  uvKnee.needsUpdate = true;
  culotteKnee.computeVertexNormals();

  cachedToleGeos = {
    head: createSculptedHeadGeometry("tole"),
    earLeft: createSculptedEarGeometry(-1),
    earRight: createSculptedEarGeometry(1),
    hairBase: createSculptedHairBaseGeometry(),
    hairLocks: TOLE_HAIR_LOCK_SPECS.map((s) =>
      createHairLockGeometry(s.pts, s.rads, s.flat)
    ),
    teeTorso: createTeeTorsoGeometry(),
    denimShirt: createOpenDenimOvershirtGeometry(false),
    denimShirtSeated: createOpenDenimOvershirtGeometry(true),
    collarBand: createBackCollarBandGeometry(),
    collarLeft: createContouredCollarLapelGeometry(-1),
    collarRight: createContouredCollarLapelGeometry(1),
    chestPocket: new RoundedBoxGeometry(0.050, 0.056, 0.005, 2, 0.002),
    neck: createTaperedLimbGeometry(0.044, 0.049, 0.120, 28),
    upperArm: createTaperedLimbGeometry(0.031, 0.0265, 0.21, 24),
    forearm: createTaperedLimbGeometry(0.0265, 0.0215, 0.19, 24),
    denimSleeve: createDenimSleeveGeometry(),
    // Shrunk cleanly strictly INSIDE flared tee hem (rx=0.139, rz=0.110) with zero hip poke-through!
    pelvis: new RoundedBoxGeometry(0.196, 0.096, 0.148, 4, 0.040),
    culotteThigh,
    culotteLower,
    culotteKnee,
    calfLimb: createTaperedLimbGeometry(0.033, 0.0255, 0.225, 24),
    bagBody: new RoundedBoxGeometry(0.152, 0.162, 0.068, 4, 0.020),
    bagFlap: new RoundedBoxGeometry(0.158, 0.090, 0.075, 4, 0.018),
    bagStrap: createFlatClosedStrapGeometry(),
    sweatDrop: createSweatDropGeometry(),
  };
  return cachedToleGeos;
}

// ============================================================================
// Expression Parameters Preset Table (matching all 7 expressions in tole.png)
// ============================================================================
type ToleFaceParams = {
  upperLid: number;
  lowerLid: number;
  happySquint: number;
  browArch: number;
  browLiftL: number;
  browLiftR: number;
  browTiltL: number;
  browTiltR: number;
  smile: number;
  smirk: number;
  frown: number;
  baseOpen: number;
  baseMouthO: number;
  baseMouthWide: number;
  showTeeth: boolean;
};

const TOLE_FACE_PRESETS: Record<ToleExpression3D, ToleFaceParams> = {
  curious: {
    upperLid: 0.14,
    lowerLid: 0.06,
    happySquint: 0,
    browArch: 0.011,
    browLiftL: 0.008,
    browLiftR: 0.006,
    browTiltL: -0.06,
    browTiltR: -0.04,
    smile: 0.60,
    smirk: 0.06,
    frown: 0,
    baseOpen: 0.16,
    baseMouthO: 0,
    baseMouthWide: 0.12,
    showTeeth: true,
  },
  happy: {
    upperLid: 0.10,
    lowerLid: 0.18,
    happySquint: 0.0,
    browArch: 0.014,
    browLiftL: 0.014,
    browLiftR: 0.014,
    browTiltL: -0.05,
    browTiltR: -0.05,
    smile: 0.95,
    smirk: 0,
    frown: 0,
    baseOpen: 0.36,
    baseMouthO: 0,
    baseMouthWide: 0.38,
    showTeeth: true,
  },
  lecture: {
    upperLid: 0.18,
    lowerLid: 0.10,
    happySquint: 0,
    browArch: 0.012,
    browLiftL: 0.014,
    browLiftR: 0.002,
    browTiltL: -0.04,
    browTiltR: 0.10,
    smile: 0.45,
    smirk: 0.24,
    frown: 0,
    baseOpen: 0.14,
    baseMouthO: 0,
    baseMouthWide: 0.12,
    showTeeth: true,
  },
  skeptical: {
    upperLid: 0.46,
    lowerLid: 0.22,
    happySquint: 0,
    browArch: 0.005,
    browLiftL: -0.005,
    browLiftR: 0.010,
    browTiltL: 0.18,
    browTiltR: -0.06,
    smile: 0,
    smirk: 0.18,
    frown: 0.28,
    baseOpen: 0,
    baseMouthO: 0,
    baseMouthWide: 0,
    showTeeth: false,
  },
  shocked: {
    upperLid: 0.0,
    lowerLid: 0.0,
    happySquint: 0,
    browArch: 0.016,
    browLiftL: 0.022,
    browLiftR: 0.022,
    browTiltL: -0.18,
    browTiltR: -0.18,
    smile: 0,
    smirk: 0,
    frown: 0.16,
    baseOpen: 0.78,
    baseMouthO: 0.88,
    baseMouthWide: 0,
    showTeeth: true,
  },
  awkward: {
    upperLid: 0.24,
    lowerLid: 0.22,
    happySquint: 0,
    browArch: 0.007,
    browLiftL: 0.009,
    browLiftR: 0.009,
    browTiltL: -0.22,
    browTiltR: -0.22,
    smile: 0.12,
    smirk: -0.20,
    frown: 0.26,
    baseOpen: 0.16,
    baseMouthO: 0.14,
    baseMouthWide: 0.16,
    showTeeth: true,
  },
  defeated: {
    upperLid: 0.48,
    lowerLid: 0.16,
    happySquint: 0,
    browArch: 0.004,
    browLiftL: -0.002,
    browLiftR: -0.002,
    browTiltL: -0.24,
    browTiltR: -0.24,
    smile: 0,
    smirk: -0.10,
    frown: 0.52,
    baseOpen: 0,
    baseMouthO: 0.20,
    baseMouthWide: 0,
    showTeeth: false,
  },
};

/**
 * Pixar-grade pure Three.js rig for Tole ("Si Anak Kota" from tole.png):
 * Analytically sculpted youthful head, cohesive sculpted wavy hair volume + 28 broad feathered
 * 3D curl ribbons, glossy hazel Pixar eyes + arched brows + 3-band lip-sync mouth, layered vintage
 * palm tee + thickened open slate-blue denim overshirt with seamless rolled sleeves & contoured
 * collar lapels, A-line khaki plaid 3/4 culottes cleanly tucked under shirt hem, articulated Pixar
 * hands & charcoal thong sandals, wristwatch on anatomical left wrist (+X), continuous flat
 * olive canvas satchel & strap, and firm palm-seated flagship smartphone.
 * 100% deterministic from Remotion `frame` (zero useFrame).
 */
export const ToleRig3D: React.FC<ToleRig3DProps> = ({
  frame,
  position = [0, 0, 0],
  rotationY = 0,
  expression = "curious",
  mouthOpen = 0,
  mouthO = 0,
  mouthWide = 0,
  eyeLookX = 0,
  eyeLookY = 0,
  headYaw = 0,
  headPitch = 0,
  headRoll = 0,
  torsoLean = 0,
  walkPhase = 0,
  sitProgress = 0,
  leftArm,
  rightArm,
  leftHandPose,
  rightHandPose,
  holdingPhone = true,
  phoneHand = "left",
  phoneFacingBack = true,
  phoneScreenOn = false,
  phoneScreenVariant = "cicilan",
  sweatProgress = 0,
  holdingBroom = false,
  broomSweep = 0,
  holdingIcedCoffee = false,
  holdingSelfieStick = false,
  holdingShoppingBag = false,
  holdingNotebook = false,
  holdingGymBottle = false,
  holdingHelmet = false,
  holdingSouvenirBox = false,
  holdingMedicineBag = false,
  holdingParcelBox = false,
  holdingKerupukPack = false,
  holdingGorenganBag = false,
  holdingBookStack = false,
  holdingAlarmClock = false,
  holdingPiggyBank = false,
  holdingToteBelanja = false,
  holdingNeckPillow = false,
  holdingPowerBank = false,
  holdingSayurBasket = false,
  holdingTagihanFolder = false,
  holdingHairSerumBag = false,
  holdingOliBottle = false,
  holdingFoodBox = false,
  holdingDocumentBag = false,
  holdingRacketBag = false,
  holdingCakeBox = false,
  holdingViralCup = false,
  holdingBoutiqueBag = false,
  holdingTravelTote = false,
  holdingSkincarePouch = false,
  holdingLaptopSleeve = false,
  holdingGadgetBoxBag = false,
  holdingSpicyTakeawayBag = false,
  holdingLaundryBundleBag = false,
  holdingKosanMoveInBox = false,
  holdingSembakoBag = false,
  holdingPuffedSnackBag = false,
  holdingCarWashKit = false,
  holdingSelfRewardBag = false,
  holdingFunRunKit = false,
  holdingRhinoGuideBag = false,
  holdingTechCheckBag = false,
  holdingCampaignSwagBag = false,
  holdingPlannerBundleBag = false,
  holdingParkingReceiptBag = false,
  holdingCashlessPouch = false,
  holdingFranchiseKitBag = false,
  holdingSeminarKitBag = false,
  holdingJobFolderBag = false,
  holdingSplitBillBag = false,
  holdingReviewParcelBag = false,
  holdingMagerDeliveryBag = false,
  holdingConcertMerchBag = false,
  holdingGoldJewelryBag = false,
  holdingResortTote = false,
  holdingMatchaCarrier = false,
  holdingCommuterBag = false,
  holdingPresentationBinder = false,
  holdingPropertyBrochureBag = false,
  holdingVehicleBrochureBag = false,
  holdingPopcornCollectorBucket = false,
  holdingSkripsiDoomsdayBinder = false,
  holdingReviewTicketBundle = false,
}) => {
  const geos = useMemo(() => getToleGeos(), []);

  // Textures & Pixar physical materials
  const headSkinTex = useMemo(() => getPixarSkinTexture("tole"), []);
  const skinBumpTex = useMemo(() => getSkinMicroBumpTexture(), []);
  const teeTex = useMemo(() => getTolePalmTeeTexture(), []);
  const denimTex = useMemo(() => getToleDenimShirtTexture(), []);
  const culottesTex = useMemo(() => getToleCulottesPlaidTexture(), []);
  const canvasBagTex = useMemo(() => getToleCanvasBagTexture(), []);

  const headSkinMat = useMemo(
    () => makeSkinMaterial(TOLE_SKIN_HEX, headSkinTex, skinBumpTex),
    [headSkinTex, skinBumpTex]
  );
  const bodySkinMat = useMemo(
    () => makeSkinMaterial(TOLE_SKIN_HEX, undefined, skinBumpTex),
    [skinBumpTex]
  );
  const teeMat = useMemo(
    () =>
      makeClothMaterial({
        map: teeTex,
        bumpMap: skinBumpTex,
        bumpScale: 0.0022,
        roughness: 0.88,
        sheen: 0.30,
        sheenColor: "#fff8ec",
      }),
    [teeTex, skinBumpTex]
  );
  const teeRibMat = useMemo(
    () =>
      makeClothMaterial({
        color: "#ebe0cf",
        bumpMap: skinBumpTex,
        bumpScale: 0.0028,
        roughness: 0.90,
        sheen: 0.25,
      }),
    [skinBumpTex]
  );
  const denimMat = useMemo(
    () =>
      makeClothMaterial({
        map: denimTex.map,
        bumpMap: denimTex.bumpMap,
        bumpScale: 0.0040,
        roughness: 0.84,
        sheen: 0.32,
        sheenColor: "#b8cee6",
        side: THREE.FrontSide,
      }),
    [denimTex]
  );
  const denimInnerLinerMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#324861", roughness: 0.92 }),
    []
  );
  const culottesMat = useMemo(
    () =>
      makeClothMaterial({
        map: culottesTex.map,
        bumpMap: culottesTex.bumpMap,
        bumpScale: 0.0040,
        roughness: 0.88,
        sheen: 0.28,
        sheenColor: "#dfd0ba",
        side: THREE.FrontSide,
      }),
    [culottesTex]
  );
  const culotteInnerShadowMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4e3d2b", roughness: 0.95 }),
    []
  );
  const bagMat = useMemo(
    () =>
      makeClothMaterial({
        map: canvasBagTex.map,
        bumpMap: canvasBagTex.bumpMap,
        bumpScale: 0.0048,
        roughness: 0.90,
        sheen: 0.24,
        sheenColor: "#a6a07a",
      }),
    [canvasBagTex]
  );
  const strapMat = useMemo(
    () =>
      makeClothMaterial({
        color: "#524e32",
        bumpMap: canvasBagTex.bumpMap,
        bumpScale: 0.0038,
        roughness: 0.88,
        sheen: 0.22,
        sheenColor: "#9c9670",
      }),
    [canvasBagTex]
  );
  const brassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#a88b54",
        roughness: 0.36,
        metalness: 0.65,
      }),
    []
  );
  const buttonMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#2b3b52",
        roughness: 0.34,
        metalness: 0.12,
        clearcoat: 0.35,
      }),
    []
  );
  const hairMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: TOLE_HAIR_HEX,
        bumpMap: skinBumpTex,
        bumpScale: 0.0016,
        roughness: 0.60,
        metalness: 0.0,
        sheen: 0.48,
        sheenRoughness: 0.46,
        sheenColor: new THREE.Color("#635046"),
      }),
    [skinBumpTex]
  );
  const watchBandMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#27272a",
        roughness: 0.56,
        metalness: 0.12,
      }),
    []
  );
  const watchBezelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#18181b",
        roughness: 0.28,
        metalness: 0.72,
      }),
    []
  );
  const sweatMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#38bdf8",
        emissive: "#0284c7",
        emissiveIntensity: 0.22,
        roughness: 0.08,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transparent: true,
        opacity: 0.90,
      }),
    []
  );

  // ========================================================================
  // Deterministic body kinematics (standing sole flush at y = 0.000; clean bench sit)
  // ========================================================================
  const sit = clamp(sitProgress, 0, 1);
  const breath = Math.sin(frame * 0.09 + 1.1) * 0.0045;
  const walkSwing = Math.sin(walkPhase) * 0.54 * (1 - sit);
  const walkBob = Math.abs(Math.sin(walkPhase)) * 0.024 * (1 - sit);
  const walkTorsoTwist = Math.sin(walkPhase) * 0.05 * (1 - sit);
  const isStandingStill = sit < 0.05 && Math.abs(walkSwing) < 0.04;

  // Standing: pelvisY=0.725 => hip(-0.030) + thigh(-0.305) + shin(-0.331) + sole(-0.0588) = 0.0002m!
  // Seated (sit=1): pelvisY=0.555 => culottes rest cleanly ON TOP of bamboo lincak slats (y~0.446)
  const pelvisY = 0.725 - sit * 0.170 + walkBob;

  const leftThighRotX = -sit * 1.50 + walkSwing;
  const rightThighRotX = -sit * 1.50 - walkSwing;
  const thighSplayY = sit * 0.085;
  // Subtle natural relaxed A-line stance when standing still (matches tole.png turnaround)
  const stanceSplayZ = isStandingStill ? 0.026 : 0;
  const leftKneeRotX = sit * 1.46 + Math.max(0, -walkSwing * 0.42);
  const rightKneeRotX = sit * 1.46 + Math.max(0, walkSwing * 0.42);

  // ========================================================================
  // Deterministic face expressions, blink & 3-band lip-sync
  // ========================================================================
  const face = TOLE_FACE_PRESETS[expression];
  const blinkPhase = (frame + 38) % 98;
  const isBlinking =
    expression !== "shocked" && blinkPhase >= 94 && blinkPhase <= 96;
  const upperLid = isBlinking ? 1.0 : face.upperLid;
  const lowerLid = isBlinking ? 0.25 : face.lowerLid;

  const talkActive = clamp(mouthOpen, 0, 1);
  const effMouthOpen = clamp(Math.max(face.baseOpen, talkActive), 0, 1);
  const effMouthO = clamp(
    Math.max(face.baseMouthO, mouthO * (talkActive > 0.04 ? 1 : 0.4)),
    0,
    1
  );
  const effMouthWide = clamp(
    Math.max(face.baseMouthWide, mouthWide * (talkActive > 0.04 ? 1 : 0.4)),
    0,
    1
  );
  const talkNod = talkActive * 0.042 * Math.sin(frame * 0.48);
  const talkBrowLift = talkActive * 0.005 * Math.sin(frame * 0.34);

  // ========================================================================
  // Arm & articulated hand poses
  // ========================================================================
  const defaultHoldLeft = holdingPhone && phoneHand === "left";
  const defaultHoldRight = holdingPhone && phoneHand === "right";
  const defaultChestHug = holdingPhone && phoneHand === "chest";

  const lArm = {
    shoulderX:
      leftArm?.shoulderX ??
      (defaultChestHug
        ? -0.66
        : defaultHoldLeft
        ? -0.60
        : -walkSwing * 0.55 - 0.04),
    shoulderY: leftArm?.shoulderY ?? (defaultChestHug ? 0.10 : defaultHoldLeft ? 0.05 : 0),
    shoulderZ: leftArm?.shoulderZ ?? (defaultChestHug ? -0.26 : defaultHoldLeft ? -0.26 : -0.22),
    elbowX:
      leftArm?.elbowX ??
      (defaultChestHug ? -1.14 : defaultHoldLeft ? -0.84 : -0.20),
    elbowY: leftArm?.elbowY ?? (defaultChestHug ? -0.18 : 0),
    elbowZ: leftArm?.elbowZ ?? (defaultChestHug ? 0.58 : defaultHoldLeft ? 0.14 : 0.05),
  };

  const rArm = {
    shoulderX:
      rightArm?.shoulderX ??
      (defaultChestHug
        ? -0.66
        : defaultHoldRight
        ? -0.60
        : walkSwing * 0.55 - 0.04),
    shoulderY: rightArm?.shoulderY ?? (defaultChestHug ? -0.10 : defaultHoldRight ? -0.05 : 0),
    shoulderZ: rightArm?.shoulderZ ?? (defaultChestHug ? 0.26 : defaultHoldRight ? 0.26 : 0.22),
    elbowX:
      rightArm?.elbowX ??
      (defaultChestHug ? -1.14 : defaultHoldRight ? -0.84 : -0.20),
    elbowY: rightArm?.elbowY ?? (defaultChestHug ? 0.18 : 0),
    elbowZ: rightArm?.elbowZ ?? (defaultChestHug ? -0.58 : defaultHoldRight ? -0.14 : -0.05),
  };

  const resolvedLeftHandPose: PixarHandPose =
    leftHandPose ??
    (defaultHoldLeft
      ? "holdPhone"
      : defaultChestHug
      ? "open"
      : "relaxed");
  const resolvedRightHandPose: PixarHandPose =
    rightHandPose ??
    (defaultHoldRight
      ? "holdPhone"
      : holdingSouvenirBox ||
        holdingMedicineBag ||
        holdingParcelBox ||
        holdingKerupukPack ||
        holdingGorenganBag ||
        holdingBookStack ||
        holdingAlarmClock ||
        holdingPiggyBank ||
        holdingToteBelanja ||
        holdingNeckPillow ||
        holdingHairSerumBag ||
        holdingOliBottle ||
        holdingFoodBox ||
        holdingDocumentBag ||
        holdingRacketBag ||
        holdingCakeBox ||
        holdingViralCup ||
        holdingBoutiqueBag ||
        holdingTravelTote ||
        holdingSkincarePouch ||
        holdingLaptopSleeve ||
        holdingGadgetBoxBag ||
        holdingSpicyTakeawayBag ||
        holdingLaundryBundleBag ||
        holdingKosanMoveInBox
      ? "fist"
      : holdingIcedCoffee ||
        holdingBroom ||
        holdingSelfieStick ||
        holdingShoppingBag ||
        holdingNotebook ||
        holdingGymBottle ||
        holdingHelmet
      ? "holdGlass"
      : defaultChestHug
      ? "open"
      : expression === "lecture"
      ? "point"
      : "relaxed");

  // Landmarks scaled cleanly into world meters
  const L = HEAD_LANDMARKS.tole;
  const S = HEAD_SCALE;
  const isCompactBustedMouth = expression === "awkward" || expression === "defeated";
  const mouthYUnit = L.mouth[1] + (isCompactBustedMouth ? 0.042 : 0.012);
  const mouthWidthScaled = L.mouthWidth * S * (isCompactBustedMouth ? 0.76 : 0.96);
  const mouthZUnit = 0.942 + clamp(effMouthOpen * 1.6, 0, 1) * 0.032;

  const buttonYLevels = [0.305, 0.215, 0.125, 0.048];
  const [pocketX, pocketY, pocketZ] = evalDenimSurface(0.66, 0.915, 0.0095, sit >= 0.45);
  const pocketYaw = Math.atan2(pocketX, pocketZ);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <group position={[0, pelvisY, 0]}>
        {/* Compact Culottes Pelvis Block tucked strictly UNDERNEATH flared cream tee hem */}
        <mesh
          geometry={geos.pelvis}
          material={culottesMat}
          position={[0, -0.054, 0.002]}
          castShadow
          receiveShadow
        />

        {/* === LEFT LEG (-X) === */}
        <group
          position={[-0.064, -0.030, 0]}
          rotation={[leftThighRotX, -thighSplayY, -stanceSplayZ]}
        >
          {/* Compact overlapping hip joint dome tucked cleanly inside tee hem */}
          <mesh material={culottesMat} position={[0, -0.004, 0]} castShadow>
            <sphereGeometry args={[0.054, 18, 14]} />
          </mesh>
          <mesh
            geometry={geos.culotteThigh}
            material={culottesMat}
            rotation={[0, Math.PI, 0]}
            castShadow
            receiveShadow
          />
          <group
            position={[0, -0.305, 0]}
            rotation={[leftKneeRotX, 0, stanceSplayZ]}
          >
            {/* Seamless UV-matched knee bridge (same radius & outward normals as thigh/lower!) */}
            <mesh
              geometry={geos.culotteKnee}
              material={culottesMat}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <mesh
              geometry={geos.culotteLower}
              material={culottesMat}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <mesh
              position={[0, -0.124, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[0.95, 1.05, 1]}
              material={culotteInnerShadowMat}
            >
              <circleGeometry args={[0.066, 18]} />
            </mesh>
            {/* Slim youthful lower calf & ankle (seam rotated to -Z back!) */}
            <mesh
              geometry={geos.calfLimb}
              material={bodySkinMat}
              position={[0, -0.228, 0]}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <group position={[0, -0.331, 0]}>
              <PixarFootSandal3D
                side={-1}
                skinColor={TOLE_SKIN_HEX}
                strapColor="#3d3937"
                soleColor="#524d4a"
                scale={1.04}
              />
            </group>
          </group>
        </group>

        {/* === RIGHT LEG (+X) === */}
        <group
          position={[0.064, -0.030, 0]}
          rotation={[rightThighRotX, thighSplayY, stanceSplayZ]}
        >
          <mesh material={culottesMat} position={[0, -0.004, 0]} castShadow>
            <sphereGeometry args={[0.054, 18, 14]} />
          </mesh>
          <mesh
            geometry={geos.culotteThigh}
            material={culottesMat}
            rotation={[0, Math.PI, 0]}
            castShadow
            receiveShadow
          />
          <group
            position={[0, -0.305, 0]}
            rotation={[rightKneeRotX, 0, -stanceSplayZ]}
          >
            <mesh
              geometry={geos.culotteKnee}
              material={culottesMat}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <mesh
              geometry={geos.culotteLower}
              material={culottesMat}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <mesh
              position={[0, -0.124, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[0.95, 1.05, 1]}
              material={culotteInnerShadowMat}
            >
              <circleGeometry args={[0.066, 18]} />
            </mesh>
            <mesh
              geometry={geos.calfLimb}
              material={bodySkinMat}
              position={[0, -0.228, 0]}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <group position={[0, -0.331, 0]}>
              <PixarFootSandal3D
                side={1}
                skinColor={TOLE_SKIN_HEX}
                strapColor="#3d3937"
                soleColor="#524d4a"
                scale={1.04}
              />
            </group>
          </group>
        </group>

        {/* === UPPER TORSO === */}
        <group
          position={[0, 0.006 + breath, 0]}
          rotation={[torsoLean + sit * 0.06, walkTorsoTwist, 0]}
        >
          {/* 1. Inner Vintage Cream Palm-Tree Graphic Tee (untucked over culottes!) */}
          <mesh
            geometry={geos.teeTorso}
            material={teeMat}
            castShadow
            receiveShadow
          />
          {/* Ribbed cream crew neckline collar ring */}
          <mesh
            position={[0, 0.388, 0.003]}
            rotation={[Math.PI / 2 + 0.06, 0, 0]}
            scale={[1.05, 0.92, 1.0]}
            material={teeRibMat}
            castShadow
          >
            <torusGeometry args={[0.056, 0.0085, 10, 24]} />
          </mesh>

          {/* 2. Sculpted Thickened Open Slate-Blue Denim Overshirt (seated variant raises front hem clear of thighs) */}
          <mesh
            geometry={sit >= 0.45 ? geos.denimShirtSeated : geos.denimShirt}
            material={denimMat}
            castShadow
            receiveShadow
          />

          {/* Curved Back Shirt Collar Stand + Contoured Folded Left/Right Denim Lapels */}
          <mesh
            geometry={geos.collarBand}
            material={denimMat}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={geos.collarLeft}
            material={denimMat}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={geos.collarRight}
            material={denimMat}
            castShadow
            receiveShadow
          />

          {/* 4 Small Round Denim Shirt Buttons oriented strictly flush with front placket normal */}
          {buttonYLevels.map((by, idx) => {
            const tBtn = clamp((by - -0.056) / (0.394 - -0.056), 0, 1);
            const [bx, bySurf, bz] = evalDenimSurface(tBtn, 0.014, 0.0102, sit >= 0.45);
            return (
              <group key={idx} position={[bx, bySurf, bz]} rotation={[0, Math.atan2(bx, bz), 0]}>
                <mesh
                  rotation={[Math.PI / 2, 0, 0]}
                  material={buttonMat}
                  castShadow
                >
                  <cylinderGeometry args={[0.0062, 0.0062, 0.0038, 12]} />
                </mesh>
              </group>
            );
          })}

          {/* Subtle Beveled Denim Chest Patch Pocket flush on left chest panel */}
          <group position={[pocketX, pocketY, pocketZ]} rotation={[0.02, pocketYaw, 0]}>
            <mesh geometry={geos.chestPocket} material={denimMat} castShadow />
            <mesh position={[0, 0.024, 0.0015]} material={denimMat}>
              <boxGeometry args={[0.051, 0.008, 0.006]} />
            </mesh>
          </group>

          {/* 3. Continuous Flat Body-Hugging Closed Olive Messenger Strap & Rear Satchel */}
          <mesh geometry={geos.bagStrap} material={strapMat} castShadow receiveShadow />
          {/* Antique brass strap adjuster buckle cleanly visible on front diagonal strap */}
          <group position={[-0.032, 0.228, 0.135]} rotation={[0.04, -0.10, -0.78]}>
            <mesh material={brassMat} castShadow>
              <boxGeometry args={[0.027, 0.023, 0.010]} />
            </mesh>
            <mesh position={[0, 0, 0.002]} material={strapMat}>
              <boxGeometry args={[0.017, 0.013, 0.011]} />
            </mesh>
          </group>

          {/* Structured Rectangular Olive Satchel resting cleanly at rear-left hip behind -X arm */}
          <group
            position={[-0.128 - sit * 0.018, 0.000 + sit * 0.048, -0.150 - sit * 0.012]}
            rotation={[0.06 - sit * 0.10, 0.24, 0.06]}
          >
            <mesh geometry={geos.bagBody} material={bagMat} castShadow receiveShadow />
            <mesh
              geometry={geos.bagFlap}
              material={bagMat}
              position={[0, 0.042, -0.002]}
              castShadow
              receiveShadow
            />
            <mesh position={[0, -0.005, -0.040]} material={strapMat} castShadow>
              <boxGeometry args={[0.024, 0.062, 0.008]} />
            </mesh>
            <mesh position={[0, -0.026, -0.043]} material={brassMat} castShadow>
              <boxGeometry args={[0.030, 0.022, 0.009]} />
            </mesh>
            <mesh position={[-0.078, 0.058, 0]} rotation={[0, Math.PI / 2, 0]} material={brassMat}>
              <torusGeometry args={[0.012, 0.003, 6, 12]} />
            </mesh>
            <mesh position={[0.078, 0.058, 0]} rotation={[0, Math.PI / 2, 0]} material={brassMat}>
              <torusGeometry args={[0.012, 0.003, 6, 12]} />
            </mesh>
          </group>

          {/* Chest-clutched Phone Position proud of front denim lapels & olive strap */}
          {holdingPhone && phoneHand === "chest" && (
            <group position={[0, 0.232, 0.200]} rotation={[0.06, 0, 0.03]}>
              <PhoneProp3D
                facingBack={phoneFacingBack}
                screenOn={phoneScreenOn}
                screenVariant={phoneScreenVariant}
                scale={1.12}
              />
            </group>
          )}

          {/* === LEFT ARM (-X) + Seamless Sloping Denim Sleeve + PixarHand3D === */}
          <group
            position={[-0.152, 0.328, 0.006]}
            rotation={[lArm.shoulderX, lArm.shoulderY, lArm.shoulderZ]}
          >
            {/* Single unified outward-normal shoulder dome + boxy rolled-cuff denim sleeve */}
            <mesh
              geometry={geos.denimSleeve}
              material={denimMat}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <mesh
              position={[0, -0.105, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              material={denimInnerLinerMat}
            >
              <circleGeometry args={[0.044, 16]} />
            </mesh>

            {/* Slim peach upper arm emerging cleanly from sleeve (seam hidden at -Z!) */}
            <mesh
              geometry={geos.upperArm}
              material={bodySkinMat}
              position={[0, -0.115, 0]}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />

            <group
              position={[0, -0.222, 0]}
              rotation={[lArm.elbowX, lArm.elbowY, lArm.elbowZ]}
            >
              <mesh
                geometry={geos.forearm}
                material={bodySkinMat}
                position={[0, -0.098, 0]}
                rotation={[0, Math.PI, 0]}
                castShadow
                receiveShadow
              />

              <group position={[0, -0.194, 0]}>
                <PixarHand3D
                  side={-1}
                  pose={resolvedLeftHandPose}
                  skinColor={TOLE_SKIN_HEX}
                  scale={0.98}
                />
              </group>

              {/* Phone seated firmly upright inside palm & curled fingers */}
              {holdingPhone && phoneHand === "left" && (
                <group
                  position={[0.030, -0.232, 0.020]}
                  rotation={[Math.PI / 2 - 0.16, 0.16, -0.08]}
                >
                  <PhoneProp3D
                    facingBack={phoneFacingBack}
                    screenOn={phoneScreenOn}
                    screenVariant={phoneScreenVariant}
                  />
                </group>
              )}
            </group>
          </group>

          {/* === RIGHT ARM (+X, Anatomical Left Wrist w/ Watch per tole.png!) === */}
          <group
            position={[0.152, 0.328, 0.006]}
            rotation={[rArm.shoulderX, rArm.shoulderY, rArm.shoulderZ]}
          >
            <mesh
              geometry={geos.denimSleeve}
              material={denimMat}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />
            <mesh
              position={[0, -0.105, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              material={denimInnerLinerMat}
            >
              <circleGeometry args={[0.044, 16]} />
            </mesh>

            <mesh
              geometry={geos.upperArm}
              material={bodySkinMat}
              position={[0, -0.115, 0]}
              rotation={[0, Math.PI, 0]}
              castShadow
              receiveShadow
            />

            <group
              position={[0, -0.222, 0]}
              rotation={[rArm.elbowX, rArm.elbowY, rArm.elbowZ]}
            >
              <mesh
                geometry={geos.forearm}
                material={bodySkinMat}
                position={[0, -0.098, 0]}
                rotation={[0, Math.PI, 0]}
                castShadow
                receiveShadow
              />

              {/* Detailed Dark Wristwatch on Anatomical Left Wrist (+X, viewer's right in front view) */}
              <group position={[0, -0.166, 0]}>
                <mesh material={watchBandMat} castShadow>
                  <cylinderGeometry args={[0.0252, 0.0246, 0.020, 20]} />
                </mesh>
                <group position={[0.022, 0, 0.008]} rotation={[0, 0.35, -Math.PI / 2]}>
                  <mesh material={watchBezelMat} castShadow>
                    <cylinderGeometry args={[0.0155, 0.0155, 0.008, 20]} />
                  </mesh>
                  <mesh position={[0, 0.0044, 0]}>
                    <cylinderGeometry args={[0.0125, 0.0125, 0.001, 18]} />
                    <meshStandardMaterial color="#ece8df" roughness={0.35} />
                  </mesh>
                  <mesh position={[0, 0.0052, -0.002]} rotation={[0, 0.4, 0]}>
                    <boxGeometry args={[0.0016, 0.0008, 0.0085]} />
                    <meshStandardMaterial color="#18181b" />
                  </mesh>
                  <mesh position={[0.0025, 0.0052, 0.001]} rotation={[0, -0.9, 0]}>
                    <boxGeometry args={[0.0014, 0.0008, 0.0065]} />
                    <meshStandardMaterial color="#18181b" />
                  </mesh>
                </group>
              </group>

              <group position={[0, -0.194, 0]}>
                <PixarHand3D
                  side={1}
                  pose={resolvedRightHandPose}
                  skinColor={TOLE_SKIN_HEX}
                  scale={0.98}
                />
              </group>

              {holdingPhone && phoneHand === "right" && (
                <group
                  position={[-0.030, -0.232, 0.020]}
                  rotation={[Math.PI / 2 - 0.16, -0.16, 0.08]}
                >
                  <PhoneProp3D
                    facingBack={phoneFacingBack}
                    screenOn={phoneScreenOn}
                    screenVariant={phoneScreenVariant}
                  />
                </group>
              )}

              {holdingIcedCoffee && (
                <group
                  position={[-0.028, -0.214, 0.022]}
                  rotation={[-(rArm.shoulderX + rArm.elbowX), 0, -rArm.shoulderZ * 0.65]}
                >
                  <IcedCoffeeProp3D />
                </group>
              )}

              {holdingBroom && (
                <group
                  position={[0.008, -0.212, 0.038]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX) + 0.16,
                    0,
                    -(rArm.shoulderZ + rArm.elbowZ) - 0.12 + broomSweep * 0.24,
                  ]}
                >
                  <BroomProp3D />
                </group>
              )}

              {holdingSelfieStick && (
                <group
                  position={[-0.028, -0.214, 0.022]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    0,
                    -(rArm.shoulderZ + rArm.elbowZ) - 0.06,
                  ]}
                >
                  <SelfieStickProp3D />
                </group>
              )}

              {holdingShoppingBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    0,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ShoppingBagProp3D />
                </group>
              )}

              {holdingNotebook && (
                <group
                  position={[0.012, -0.216, 0.026]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX) + 0.28,
                    -0.22,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <NotebookProp3D />
                </group>
              )}

              {holdingGymBottle && (
                <group
                  position={[0.008, -0.220, 0.032]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    0,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <TumblerGymProp3D />
                </group>
              )}

              {holdingHelmet && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.18,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <HelmetProp3D />
                </group>
              )}
              {holdingSouvenirBox && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SouvenirBoxProp3D />
                </group>
              )}
              {holdingMedicineBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <MedicineBagProp3D />
                </group>
              )}
              {holdingParcelBox && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ParcelBoxProp3D />
                </group>
              )}
              {holdingKerupukPack && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <KerupukPackProp3D />
                </group>
              )}
              {holdingGorenganBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <GorenganBagProp3D />
                </group>
              )}
              {holdingBookStack && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <BookStackProp3D />
                </group>
              )}
              {holdingAlarmClock && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <AlarmClockProp3D />
                </group>
              )}
              {holdingPiggyBank && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <PiggyBankProp3D />
                </group>
              )}
              {holdingToteBelanja && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ToteBelanjaProp3D />
                </group>
              )}
              {holdingNeckPillow && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <NeckPillowProp3D />
                </group>
              )}
              {holdingPowerBank && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <PowerBankProp3D />
                </group>
              )}
              {holdingSayurBasket && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SayurBasketProp3D />
                </group>
              )}
              {holdingTagihanFolder && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <TagihanFolderProp3D />
                </group>
              )}
              {holdingHairSerumBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <HairSerumBagProp3D />
                </group>
              )}
              {holdingOliBottle && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <OliBottleProp3D />
                </group>
              )}
              {holdingFoodBox && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <FoodBoxProp3D />
                </group>
              )}
              {holdingDocumentBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <DocumentBagProp3D />
                </group>
              )}
              {holdingRacketBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <RacketBagProp3D />
                </group>
              )}
              {holdingCakeBox && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <CakeBoxProp3D />
                </group>
              )}
              {holdingViralCup && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ViralCupProp3D />
                </group>
              )}
              {holdingBoutiqueBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <BoutiqueBagProp3D />
                </group>
              )}
              {holdingTravelTote && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <TravelToteProp3D />
                </group>
              )}
              {holdingSkincarePouch && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SkincarePouchProp3D />
                </group>
              )}
              {holdingLaptopSleeve && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <LaptopSleeveProp3D />
                </group>
              )}
              {holdingGadgetBoxBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <GadgetBoxBagProp3D />
                </group>
              )}
              {holdingSpicyTakeawayBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SpicyTakeawayBagProp3D />
                </group>
              )}
              {holdingLaundryBundleBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <LaundryBundleBagProp3D />
                </group>
              )}
              {holdingKosanMoveInBox && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <KosanMoveInBoxProp3D />
                </group>
              )}
              {holdingSembakoBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SembakoBagProp3D />
                </group>
              )}
              {holdingPuffedSnackBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <PuffedSnackBagProp3D />
                </group>
              )}
              {holdingCarWashKit && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <CarWashKitProp3D />
                </group>
              )}
              {holdingSelfRewardBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SelfRewardBagProp3D />
                </group>
              )}
              {holdingFunRunKit && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <FunRunKitProp3D />
                </group>
              )}
              {holdingRhinoGuideBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <RhinoGuideBagProp3D />
                </group>
              )}
              {holdingTechCheckBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <TechCheckBagProp3D />
                </group>
              )}
              {holdingCampaignSwagBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <CampaignSwagBagProp3D />
                </group>
              )}
              {holdingPlannerBundleBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <PlannerBundleBagProp3D />
                </group>
              )}
              {holdingParkingReceiptBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ParkingReceiptBagProp3D />
                </group>
              )}
              {holdingCashlessPouch && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <CashlessPouchProp3D />
                </group>
              )}
              {holdingFranchiseKitBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <FranchiseKitBagProp3D />
                </group>
              )}
              {holdingSeminarKitBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SeminarKitBagProp3D />
                </group>
              )}
              {holdingJobFolderBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <JobFolderBagProp3D />
                </group>
              )}
              {holdingSplitBillBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SplitBillDoggyBagProp3D />
                </group>
              )}
              {holdingReviewParcelBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ReviewParcelBagProp3D />
                </group>
              )}
              {holdingMagerDeliveryBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <MagerDeliveryBagProp3D />
                </group>
              )}
              {holdingConcertMerchBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ConcertMerchBagProp3D />
                </group>
              )}
              {holdingGoldJewelryBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <GoldJewelryBagProp3D />
                </group>
              )}
              {holdingResortTote && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ResortToteProp3D />
                </group>
              )}
              {holdingMatchaCarrier && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <MatchaCarrierProp3D />
                </group>
              )}
              {holdingCommuterBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <CommuterBagProp3D />
                </group>
              )}
              {holdingPresentationBinder && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <PresentationBinderProp3D />
                </group>
              )}
              {holdingPropertyBrochureBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <PropertyBrochureBagProp3D />
                </group>
              )}
              {holdingVehicleBrochureBag && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <VehicleBrochureBagProp3D />
                </group>
              )}
              {holdingPopcornCollectorBucket && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <PopcornCollectorBucketProp3D />
                </group>
              )}
              {holdingSkripsiDoomsdayBinder && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <SkripsiDoomsdayBinderProp3D />
                </group>
              )}
              {holdingReviewTicketBundle && (
                <group
                  position={[0.004, -0.226, 0.014]}
                  rotation={[
                    -(rArm.shoulderX + rArm.elbowX),
                    -0.15,
                    -(rArm.shoulderZ + rArm.elbowZ),
                  ]}
                >
                  <ReviewTicketBundleProp3D />
                </group>
              )}
            </group>
          </group>

          {/* === SLIM YOUTHFUL NECK (shorter & slightly fuller to match compact tole.png chin) === */}
          <mesh
            geometry={geos.neck}
            material={bodySkinMat}
            position={[0, 0.432, -0.004]}
            rotation={[0, Math.PI, 0]}
            castShadow
            receiveShadow
          />

          {/* === PIXAR HEAD, EXPRESSIVE FACE & COHESIVE SCULPTED CURLY HAIR === */}
          <group
            position={[0, 0.592, 0.006]}
            rotation={[headPitch + talkNod, headYaw, headRoll]}
          >
            {/* Sculpted Head Mesh + Big Pixar Ears + Wavy Hair Volume Base + 28 Broad Curl Ribbons */}
            <group scale={S}>
              <mesh
                geometry={geos.head}
                material={headSkinMat}
                castShadow
                receiveShadow
              />

              {/* Sculpted Pixar Left & Right Ears (dynamically follows HEAD_LANDMARKS.tole.earScale!) */}
              <mesh
                geometry={geos.earLeft}
                material={bodySkinMat}
                position={L.earLeft}
                scale={L.earScale}
                castShadow
                receiveShadow
              />
              <mesh
                geometry={geos.earRight}
                material={bodySkinMat}
                position={L.earRight}
                scale={L.earScale}
                castShadow
                receiveShadow
              />

              {/* Cohesive Sculpted Wavy Hair Volume Base (eliminates all bald scalp gaps!) */}
              <mesh
                geometry={geos.hairBase}
                material={hairMat}
                castShadow
                receiveShadow
              />

              {/* 28 Broad, Feathered, Overlapping 3D Curly/Wavy Black Hair Ribbons */}
              {geos.hairLocks.map((lockGeo, idx) => (
                <mesh
                  key={idx}
                  geometry={lockGeo}
                  material={hairMat}
                  castShadow
                  receiveShadow
                />
              ))}
            </group>

            {/* Expressive Big Dark-Hazel Pixar Eyes with Bright Catchlights */}
            <group
              position={[L.eyeLeft[0] * S, L.eyeLeft[1] * S, L.eyeLeft[2] * S]}
            >
              <PixarEye3D
                side={-1}
                radius={L.eyeRadius * S}
                lookX={eyeLookX}
                lookY={eyeLookY}
                upperLid={upperLid}
                lowerLid={lowerLid}
                happySquint={face.happySquint}
                irisTone="warmHazel"
                skinColor={TOLE_SKIN_HEX}
              />
            </group>
            <group
              position={[L.eyeRight[0] * S, L.eyeRight[1] * S, L.eyeRight[2] * S]}
            >
              <PixarEye3D
                side={1}
                radius={L.eyeRadius * S}
                lookX={eyeLookX}
                lookY={eyeLookY}
                upperLid={upperLid}
                lowerLid={lowerLid}
                happySquint={face.happySquint}
                irisTone="warmHazel"
                skinColor={TOLE_SKIN_HEX}
              />
            </group>

            {/* Lively Sculpted Arched Black Eyebrows */}
            <group
              position={[L.browLeft[0] * S, L.browLeft[1] * S, L.browLeft[2] * S]}
            >
              <PixarBrow3D
                side={-1}
                thickness={0.0108}
                length={0.066}
                arch={face.browArch}
                tilt={face.browTiltL}
                lift={face.browLiftL + talkBrowLift}
                color={TOLE_HAIR_HEX}
              />
            </group>
            <group
              position={[L.browRight[0] * S, L.browRight[1] * S, L.browRight[2] * S]}
            >
              <PixarBrow3D
                side={1}
                thickness={0.0108}
                length={0.066}
                arch={face.browArch}
                tilt={face.browTiltR}
                lift={face.browLiftR + talkBrowLift}
                color={TOLE_HAIR_HEX}
              />
            </group>

            {/* Expressive 3-Band Lip-Sync & Comedy Pixar Mouth */}
            <group
              position={[L.mouth[0] * S, mouthYUnit * S, mouthZUnit * S]}
            >
              <PixarMouth3D
                width={mouthWidthScaled}
                open={effMouthOpen}
                mouthO={effMouthO}
                mouthWide={effMouthWide}
                smile={face.smile}
                smirk={face.smirk}
                frown={face.frown}
                showTeeth={face.showTeeth}
                lipColor="#cf7e68"
              />
            </group>

            {/* Glossy Blue Anime/Pixar Sweat Drop near Right Temple */}
            {sweatProgress > 0 && (
              <group
                position={[
                  0.146,
                  0.068 - (sweatProgress % 1) * 0.088,
                  0.118,
                ]}
                rotation={[0.08, 0.42, -0.10]}
              >
                <mesh geometry={geos.sweatDrop} material={sweatMat} castShadow />
                <mesh position={[-0.004, -0.006, 0.011]} scale={[0.7, 1.3, 0.5]}>
                  <sphereGeometry args={[0.0042, 10, 8]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
            )}
          </group>
        </group>
      </group>
    </group>
  );
};
