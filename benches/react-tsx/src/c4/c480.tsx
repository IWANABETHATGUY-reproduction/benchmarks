import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1441 } from '../c14/c1441';
import { Component1442 } from '../c14/c1442';
import { Component1443 } from '../c14/c1443';

interface Item480<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode480 { Compact, Expanded, Hidden }

export interface Component480Props extends BaseProps {
  label?: string;
  initialMode?: Mode480;
  children?: ReactNode;
}

function computeItems480(seed: number, size: number): Item480[] {
  const items: Item480[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 413) % 997 });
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

export function Component480({ id, depth, className, onSelect, label = 'Component 480', initialMode = Mode480.Compact }: Component480Props) {
  const [mode, setMode] = useState<Mode480>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems480(413, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode480.Compact ? Mode480.Expanded : Mode480.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode480.Hidden) return null;

  return (
    <section className={classNames('component-480', className, mode === Mode480.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode480.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1441 id={id + '-1441'} depth={depth + 1} onSelect={onSelect} />
        <Component1442 id={id + '-1442'} depth={depth + 1} onSelect={onSelect} />
        <Component1443 id={id + '-1443'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
