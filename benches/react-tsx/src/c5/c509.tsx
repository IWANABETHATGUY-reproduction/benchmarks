import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1528 } from '../c15/c1528';
import { Component1529 } from '../c15/c1529';
import { Component1530 } from '../c15/c1530';

interface Item509<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode509 { Compact, Expanded, Hidden }

export interface Component509Props extends BaseProps {
  label?: string;
  initialMode?: Mode509;
  children?: ReactNode;
}

function computeItems509(seed: number, size: number): Item509[] {
  const items: Item509[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 736) % 997 });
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

export function Component509({ id, depth, className, onSelect, label = 'Component 509', initialMode = Mode509.Compact }: Component509Props) {
  const [mode, setMode] = useState<Mode509>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems509(736, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode509.Compact ? Mode509.Expanded : Mode509.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode509.Hidden) return null;

  return (
    <section className={classNames('component-509', className, mode === Mode509.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode509.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1528 id={id + '-1528'} depth={depth + 1} onSelect={onSelect} />
        <Component1529 id={id + '-1529'} depth={depth + 1} onSelect={onSelect} />
        <Component1530 id={id + '-1530'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
