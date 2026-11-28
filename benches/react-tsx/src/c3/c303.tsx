import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component910 } from '../c9/c910';
import { Component911 } from '../c9/c911';
import { Component912 } from '../c9/c912';

interface Item303<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode303 { Compact, Expanded, Hidden }

export interface Component303Props extends BaseProps {
  label?: string;
  initialMode?: Mode303;
  children?: ReactNode;
}

function computeItems303(seed: number, size: number): Item303[] {
  const items: Item303[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 159) % 997 });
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

export function Component303({ id, depth, className, onSelect, label = 'Component 303', initialMode = Mode303.Compact }: Component303Props) {
  const [mode, setMode] = useState<Mode303>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems303(159, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode303.Compact ? Mode303.Expanded : Mode303.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode303.Hidden) return null;

  return (
    <section className={classNames('component-303', className, mode === Mode303.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode303.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component910 id={id + '-910'} depth={depth + 1} onSelect={onSelect} />
        <Component911 id={id + '-911'} depth={depth + 1} onSelect={onSelect} />
        <Component912 id={id + '-912'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
