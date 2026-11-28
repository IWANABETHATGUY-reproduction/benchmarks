import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1057 } from '../c10/c1057';
import { Component1058 } from '../c10/c1058';
import { Component1059 } from '../c10/c1059';

interface Item352<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode352 { Compact, Expanded, Hidden }

export interface Component352Props extends BaseProps {
  label?: string;
  initialMode?: Mode352;
  children?: ReactNode;
}

function computeItems352(seed: number, size: number): Item352[] {
  const items: Item352[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 503) % 997 });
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

export function Component352({ id, depth, className, onSelect, label = 'Component 352', initialMode = Mode352.Compact }: Component352Props) {
  const [mode, setMode] = useState<Mode352>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems352(503, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode352.Compact ? Mode352.Expanded : Mode352.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode352.Hidden) return null;

  return (
    <section className={classNames('component-352', className, mode === Mode352.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode352.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1057 id={id + '-1057'} depth={depth + 1} onSelect={onSelect} />
        <Component1058 id={id + '-1058'} depth={depth + 1} onSelect={onSelect} />
        <Component1059 id={id + '-1059'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
