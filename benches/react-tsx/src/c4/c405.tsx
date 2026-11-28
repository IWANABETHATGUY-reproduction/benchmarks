import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1216 } from '../c12/c1216';
import { Component1217 } from '../c12/c1217';
import { Component1218 } from '../c12/c1218';

interface Item405<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode405 { Compact, Expanded, Hidden }

export interface Component405Props extends BaseProps {
  label?: string;
  initialMode?: Mode405;
  children?: ReactNode;
}

function computeItems405(seed: number, size: number): Item405[] {
  const items: Item405[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 83) % 997 });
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

export function Component405({ id, depth, className, onSelect, label = 'Component 405', initialMode = Mode405.Compact }: Component405Props) {
  const [mode, setMode] = useState<Mode405>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems405(83, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode405.Compact ? Mode405.Expanded : Mode405.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode405.Hidden) return null;

  return (
    <section className={classNames('component-405', className, mode === Mode405.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode405.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1216 id={id + '-1216'} depth={depth + 1} onSelect={onSelect} />
        <Component1217 id={id + '-1217'} depth={depth + 1} onSelect={onSelect} />
        <Component1218 id={id + '-1218'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
