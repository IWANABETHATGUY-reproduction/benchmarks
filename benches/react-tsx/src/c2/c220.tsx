import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component661 } from '../c6/c661';
import { Component662 } from '../c6/c662';
import { Component663 } from '../c6/c663';

interface Item220<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode220 { Compact, Expanded, Hidden }

export interface Component220Props extends BaseProps {
  label?: string;
  initialMode?: Mode220;
  children?: ReactNode;
}

function computeItems220(seed: number, size: number): Item220[] {
  const items: Item220[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 67) % 997 });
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

export function Component220({ id, depth, className, onSelect, label = 'Component 220', initialMode = Mode220.Compact }: Component220Props) {
  const [mode, setMode] = useState<Mode220>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems220(67, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode220.Compact ? Mode220.Expanded : Mode220.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode220.Hidden) return null;

  return (
    <section className={classNames('component-220', className, mode === Mode220.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode220.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component661 id={id + '-661'} depth={depth + 1} onSelect={onSelect} />
        <Component662 id={id + '-662'} depth={depth + 1} onSelect={onSelect} />
        <Component663 id={id + '-663'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
