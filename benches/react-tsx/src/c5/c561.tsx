import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1684 } from '../c16/c1684';
import { Component1685 } from '../c16/c1685';
import { Component1686 } from '../c16/c1686';

interface Item561<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode561 { Compact, Expanded, Hidden }

export interface Component561Props extends BaseProps {
  label?: string;
  initialMode?: Mode561;
  children?: ReactNode;
}

function computeItems561(seed: number, size: number): Item561[] {
  const items: Item561[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 344) % 997 });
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

export function Component561({ id, depth, className, onSelect, label = 'Component 561', initialMode = Mode561.Compact }: Component561Props) {
  const [mode, setMode] = useState<Mode561>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems561(344, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode561.Compact ? Mode561.Expanded : Mode561.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode561.Hidden) return null;

  return (
    <section className={classNames('component-561', className, mode === Mode561.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode561.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1684 id={id + '-1684'} depth={depth + 1} onSelect={onSelect} />
        <Component1685 id={id + '-1685'} depth={depth + 1} onSelect={onSelect} />
        <Component1686 id={id + '-1686'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
