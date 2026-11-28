import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1420 } from '../c14/c1420';
import { Component1421 } from '../c14/c1421';
import { Component1422 } from '../c14/c1422';

interface Item473<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode473 { Compact, Expanded, Hidden }

export interface Component473Props extends BaseProps {
  label?: string;
  initialMode?: Mode473;
  children?: ReactNode;
}

function computeItems473(seed: number, size: number): Item473[] {
  const items: Item473[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 326) % 997 });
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

export function Component473({ id, depth, className, onSelect, label = 'Component 473', initialMode = Mode473.Compact }: Component473Props) {
  const [mode, setMode] = useState<Mode473>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems473(326, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode473.Compact ? Mode473.Expanded : Mode473.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode473.Hidden) return null;

  return (
    <section className={classNames('component-473', className, mode === Mode473.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode473.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1420 id={id + '-1420'} depth={depth + 1} onSelect={onSelect} />
        <Component1421 id={id + '-1421'} depth={depth + 1} onSelect={onSelect} />
        <Component1422 id={id + '-1422'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
