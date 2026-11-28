import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3568 } from '../c35/c3568';
import { Component3569 } from '../c35/c3569';
import { Component3570 } from '../c35/c3570';

interface Item1189<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1189 { Compact, Expanded, Hidden }

export interface Component1189Props extends BaseProps {
  label?: string;
  initialMode?: Mode1189;
  children?: ReactNode;
}

function computeItems1189(seed: number, size: number): Item1189[] {
  const items: Item1189[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 303) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component1189({ id, depth, className, onSelect, label = 'Component 1189', initialMode = Mode1189.Compact }: Component1189Props) {
  const [mode, setMode] = useState<Mode1189>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1189(303, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1189.Compact ? Mode1189.Expanded : Mode1189.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1189.Hidden) return null;

  return (
    <section className={classNames('component-1189', className, mode === Mode1189.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1189.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3568 id={id + '-3568'} depth={depth + 1} onSelect={onSelect} />
        <Component3569 id={id + '-3569'} depth={depth + 1} onSelect={onSelect} />
        <Component3570 id={id + '-3570'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
