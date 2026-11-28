import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2131 } from '../c21/c2131';
import { Component2132 } from '../c21/c2132';
import { Component2133 } from '../c21/c2133';

interface Item710<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode710 { Compact, Expanded, Hidden }

export interface Component710Props extends BaseProps {
  label?: string;
  initialMode?: Mode710;
  children?: ReactNode;
}

function computeItems710(seed: number, size: number): Item710[] {
  const items: Item710[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 44) % 997 });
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

export function Component710({ id, depth, className, onSelect, label = 'Component 710', initialMode = Mode710.Compact }: Component710Props) {
  const [mode, setMode] = useState<Mode710>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems710(44, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode710.Compact ? Mode710.Expanded : Mode710.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode710.Hidden) return null;

  return (
    <section className={classNames('component-710', className, mode === Mode710.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode710.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2131 id={id + '-2131'} depth={depth + 1} onSelect={onSelect} />
        <Component2132 id={id + '-2132'} depth={depth + 1} onSelect={onSelect} />
        <Component2133 id={id + '-2133'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
