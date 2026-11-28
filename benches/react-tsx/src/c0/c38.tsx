import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component115 } from '../c1/c115';
import { Component116 } from '../c1/c116';
import { Component117 } from '../c1/c117';

interface Item38<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode38 { Compact, Expanded, Hidden }

export interface Component38Props extends BaseProps {
  label?: string;
  initialMode?: Mode38;
  children?: ReactNode;
}

function computeItems38(seed: number, size: number): Item38[] {
  const items: Item38[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 153) % 997 });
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

export function Component38({ id, depth, className, onSelect, label = 'Component 38', initialMode = Mode38.Compact }: Component38Props) {
  const [mode, setMode] = useState<Mode38>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems38(153, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode38.Compact ? Mode38.Expanded : Mode38.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode38.Hidden) return null;

  return (
    <section className={classNames('component-38', className, mode === Mode38.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode38.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component115 id={id + '-115'} depth={depth + 1} onSelect={onSelect} />
        <Component116 id={id + '-116'} depth={depth + 1} onSelect={onSelect} />
        <Component117 id={id + '-117'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
