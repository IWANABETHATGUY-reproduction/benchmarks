import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component295 } from '../c2/c295';
import { Component296 } from '../c2/c296';
import { Component297 } from '../c2/c297';

interface Item98<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode98 { Compact, Expanded, Hidden }

export interface Component98Props extends BaseProps {
  label?: string;
  initialMode?: Mode98;
  children?: ReactNode;
}

function computeItems98(seed: number, size: number): Item98[] {
  const items: Item98[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 300) % 997 });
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

export function Component98({ id, depth, className, onSelect, label = 'Component 98', initialMode = Mode98.Compact }: Component98Props) {
  const [mode, setMode] = useState<Mode98>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems98(300, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode98.Compact ? Mode98.Expanded : Mode98.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode98.Hidden) return null;

  return (
    <section className={classNames('component-98', className, mode === Mode98.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode98.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component295 id={id + '-295'} depth={depth + 1} onSelect={onSelect} />
        <Component296 id={id + '-296'} depth={depth + 1} onSelect={onSelect} />
        <Component297 id={id + '-297'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
