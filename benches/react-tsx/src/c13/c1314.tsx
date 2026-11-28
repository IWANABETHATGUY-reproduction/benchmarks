import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3943 } from '../c39/c3943';
import { Component3944 } from '../c39/c3944';
import { Component3945 } from '../c39/c3945';

interface Item1314<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1314 { Compact, Expanded, Hidden }

export interface Component1314Props extends BaseProps {
  label?: string;
  initialMode?: Mode1314;
  children?: ReactNode;
}

function computeItems1314(seed: number, size: number): Item1314[] {
  const items: Item1314[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 540) % 997 });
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

export function Component1314({ id, depth, className, onSelect, label = 'Component 1314', initialMode = Mode1314.Compact }: Component1314Props) {
  const [mode, setMode] = useState<Mode1314>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1314(540, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1314.Compact ? Mode1314.Expanded : Mode1314.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1314.Hidden) return null;

  return (
    <section className={classNames('component-1314', className, mode === Mode1314.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1314.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3943 id={id + '-3943'} depth={depth + 1} onSelect={onSelect} />
        <Component3944 id={id + '-3944'} depth={depth + 1} onSelect={onSelect} />
        <Component3945 id={id + '-3945'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
