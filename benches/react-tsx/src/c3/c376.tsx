import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1129 } from '../c11/c1129';
import { Component1130 } from '../c11/c1130';
import { Component1131 } from '../c11/c1131';

interface Item376<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode376 { Compact, Expanded, Hidden }

export interface Component376Props extends BaseProps {
  label?: string;
  initialMode?: Mode376;
  children?: ReactNode;
}

function computeItems376(seed: number, size: number): Item376[] {
  const items: Item376[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 138) % 997 });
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

export function Component376({ id, depth, className, onSelect, label = 'Component 376', initialMode = Mode376.Compact }: Component376Props) {
  const [mode, setMode] = useState<Mode376>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems376(138, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode376.Compact ? Mode376.Expanded : Mode376.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode376.Hidden) return null;

  return (
    <section className={classNames('component-376', className, mode === Mode376.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode376.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1129 id={id + '-1129'} depth={depth + 1} onSelect={onSelect} />
        <Component1130 id={id + '-1130'} depth={depth + 1} onSelect={onSelect} />
        <Component1131 id={id + '-1131'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
